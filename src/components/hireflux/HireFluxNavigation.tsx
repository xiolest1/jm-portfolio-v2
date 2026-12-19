import { useEffect, useRef, useState, type RefObject } from 'react'
import { caseChapters, fragmentAliases } from '../../content/hirefluxPresentation'
import styles from './HireFluxPresentation.module.css'

type Chapter = (typeof caseChapters)[number]['id']
type Location = Chapter | 'overview' | 'limits'

function fragmentTarget(hash: string) {
  try {
    const id = decodeURIComponent(hash.slice(1))
    return document.getElementById(id)
  } catch {
    return null
  }
}

function revealFragment(target: HTMLElement, focus = false) {
  for (let element: HTMLElement | null = target; element; element = element.parentElement) {
    if (element instanceof HTMLDetailsElement) element.open = true
  }

  const alias = target.id as keyof typeof fragmentAliases
  const headingId = Object.hasOwn(fragmentAliases, alias) ? fragmentAliases[alias] : target.getAttribute('aria-labelledby')
  const heading = headingId && !headingId.includes(' ') ? document.getElementById(headingId) : null
  const summary = target.id === 'chapter-index' ? target.querySelector('summary') : null
  const mobileChapterControl = summary?.getClientRects().length ? summary : null
  const destination = target instanceof HTMLDetailsElement
    ? target.querySelector('summary') ?? target
    : mobileChapterControl ?? heading ?? target
  destination.scrollIntoView({ block: 'start', behavior: 'instant' })

  if (focus) {
    if (!destination.matches('summary, a[href], button, input, [tabindex]')) destination.tabIndex = -1
    destination.focus({ preventScroll: true })
  }
}

export function HireFluxNavigation({ article }: { article: RefObject<HTMLElement | null> }) {
  const rail = useRef<HTMLElement>(null)
  const jump = useRef<HTMLDetailsElement>(null)
  const [active, setActive] = useState<Location>('overview')
  const location = caseChapters.find(chapter => chapter.id === active)?.label
    ?? (active === 'limits' ? 'Conclusion' : 'Overview')

  useEffect(() => {
    const page = article.current
    const nav = rail.current
    if (!page || !nav) return

    const lifecycle = new AbortController()
    const { signal } = lifecycle
    const ids: Location[] = [...caseChapters.map(chapter => chapter.id), 'limits']
    const sections = ids.flatMap(id => {
      const element = document.getElementById(id)
      return element ? [{ id, element }] : []
    })
    let positions: { id: Location; top: number }[] = []
    let edge = 0
    let bottom = 0
    let frame = 0
    let initialAlignment = 0
    let initialHash = window.location.hash
    let needsMeasurement = true

    const readPosition = () => {
      frame = 0
      if (needsMeasurement) {
        positions = sections.map(({ id, element }) => ({ id, top: element.getBoundingClientRect().top + window.scrollY }))
          .sort((a, b) => a.top - b.top)
        const sticky = getComputedStyle(nav).position === 'sticky'
        const height = nav.offsetHeight
        edge = Math.max(window.innerHeight * .23, sticky ? height + 22 : 88)
        bottom = document.documentElement.scrollHeight - window.innerHeight
        document.documentElement.style.setProperty('--case-rail', (height + 12) + 'px')
        needsMeasurement = false
      }
      const atLine = positions.findLast(({ top }) => top <= window.scrollY + edge)?.id ?? 'overview'
      // The closing may be too short to reach the reading line on tall screens.
      setActive(window.scrollY >= bottom - 1 ? 'limits' : atLine)
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(readPosition)
    }

    function invalidate() {
      needsMeasurement = true
      schedule()
    }

    function alignLocation() {
      const target = fragmentTarget(window.location.hash)
      if (target && page?.contains(target)) revealFragment(target)
      invalidate()
    }

    function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null
      if (!anchor) return
      const target = fragmentTarget(anchor.hash)
      if (!target || !page?.contains(target)) return

      event.preventDefault()
      stopInitialAlignment()
      if (jump.current?.contains(anchor)) jump.current.open = false
      if (window.location.hash !== anchor.hash) window.history.pushState(null, '', anchor.hash)
      revealFragment(target, true)
      invalidate()
    }

    function queueInitialAlignment() {
      if (!initialHash || window.location.hash !== initialHash) return
      cancelAnimationFrame(initialAlignment)
      initialAlignment = requestAnimationFrame(() => {
        initialAlignment = requestAnimationFrame(() => {
          if (initialHash && window.location.hash === initialHash) alignLocation()
        })
      })
    }

    function stopInitialAlignment() {
      initialHash = ''
      cancelAnimationFrame(initialAlignment)
    }

    function updateLayout() {
      // ResizeObserver runs after layout. Measure here instead of forcing a
      // second layout in a pre-paint frame while the first fonts arrive.
      cancelAnimationFrame(frame)
      needsMeasurement = true
      readPosition()
      queueInitialAlignment()
    }

    const sizes = new ResizeObserver(updateLayout)
    sizes.observe(page)
    sizes.observe(nav)
    sections.forEach(({ element }) => sizes.observe(element))
    window.addEventListener('scroll', schedule, { passive: true, signal })
    window.addEventListener('resize', invalidate, { passive: true, signal })
    window.addEventListener('hashchange', () => {
      stopInitialAlignment()
      alignLocation()
    }, { signal })
    window.addEventListener('pageshow', event => {
      if (event.persisted) invalidate()
    }, { signal })
    window.addEventListener('pointerdown', stopInitialAlignment, { passive: true, signal })
    window.addEventListener('wheel', stopInitialAlignment, { passive: true, signal })
    window.addEventListener('keydown', stopInitialAlignment, { signal })
    page.addEventListener('toggle', invalidate, { capture: true, signal })
    page.addEventListener('click', navigate, { signal })

    if (initialHash) alignLocation()
    void document.fonts.ready.then(() => {
      if (!signal.aborted) queueInitialAlignment()
    })

    return () => {
      lifecycle.abort()
      document.documentElement.style.removeProperty('--case-rail')
      sizes.disconnect()
      cancelAnimationFrame(frame)
      cancelAnimationFrame(initialAlignment)
    }
  }, [article])

  function chapterLinks() {
    return (
      <ol className={styles.chapterLinks}>
        {caseChapters.map(chapter => (
          <li key={chapter.id}>
            <a href={`#${chapter.id}`} aria-current={chapter.id === active ? 'location' : undefined}>
              {'number' in chapter && <span aria-hidden="true">{chapter.number}</span>}
              {chapter.label}
            </a>
          </li>
        ))}
      </ol>
    )
  }

  return (
    <nav ref={rail} className={styles.chapterNav} id="chapter-index" aria-label="Case study chapters">
      <div className={styles.page}>
        <div className={styles.wideLinks}>{chapterLinks()}</div>
        <details
          ref={jump}
          className={styles.jump}
          onKeyDown={event => {
            if (event.key !== 'Escape' || !event.currentTarget.open) return
            event.preventDefault()
            event.currentTarget.open = false
            event.currentTarget.querySelector('summary')?.focus({ preventScroll: true })
          }}
        >
          <summary aria-label={`Jump to chapter. Current location: ${location}`}>
            <span>Jump to chapter</span>
            <span className={styles.location} aria-hidden="true">{location}</span>
          </summary>
          {chapterLinks()}
        </details>
      </div>
    </nav>
  )
}
