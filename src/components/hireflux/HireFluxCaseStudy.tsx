import { useEffect, useRef } from 'react'
import { hireFlux } from '../../content/projects'
import { site } from '../../content/site'
import { evidence } from '../../content/hirefluxCaseStudy'
import { HireFluxEngineering } from './HireFluxEngineering'
import { HireFluxNavigation } from './HireFluxNavigation'
import { HireFluxNotebook } from './HireFluxNotebook'
import { HireFluxOpening, HireFluxProduct } from './HireFluxProduct'
import { RetryScene, SourceLink } from './HireFluxVisuals'
import presentation from './HireFluxPresentation.module.css'
import styles from './HireFluxCaseStudy.module.css'

export function HireFluxCaseStudy() {
  const article = useRef<HTMLElement>(null)
  const archive = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scenes = archive.current?.querySelectorAll('[data-scene]')
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.setAttribute('data-seen', 'true')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -12% 0px', threshold: .08 })
    scenes?.forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return <article ref={article} className={presentation.caseStudy} aria-label="HireFlux engineering case study">
    <HireFluxOpening />
    <HireFluxNavigation article={article} />
    <HireFluxProduct />
    <HireFluxEngineering />

    <div ref={archive} className={styles.legacy}>
      <section className={presentation.history} id="investigation" aria-labelledby="investigation-heading">
        <p className={presentation.eyebrow}>Design history</p>
        <h2 id="investigation-heading">How Home changed</h2>
        <p>Four earlier surfaces competed to suggest the next step. The investigation found that inconsistent timing rules made undated work look urgent and time in a stage look overdue.</p>
        <div id="decision-model">
          <h3>Original design alternatives</h3>
          <p>The redesign consolidated the rules, then separated saved commitments from review suggestions in the composition. A failed refresh still cannot justify an all-clear.</p>
          <a href="#evidence-problem">Inspect the original investigation and alternatives</a>
        </div>
      </section>

      <section className={styles.recoveryStory} id="demo-lifecycle" aria-labelledby="recovery-title">
        <div className={styles.recoveryHeading}>
          <div>
            <p className={styles.eyebrow}>Another failure / demo entry</p>
            <h2 id="recovery-title">A lost response.<br /><span>One ready workspace.</span></h2>
          </div>
          <p>If creation succeeds but its reply is lost, a same-key retry recovers the ready, unexpired workspace with its original identity and expiry.</p>
        </div>
        <RetryScene />
        <p className={styles.provenance}>Temporary identity avoids signup. Public entry still needs throttling, monitoring, and cost controls; access expiry is not exact-time deletion.</p>
      </section>

      <section className={styles.proofChapter} id="verification" data-chapter aria-labelledby="verification-heading">
        <span id="proof" className={styles.anchorAlias} />
        <header className={styles.proofHeading} data-scene><p className={styles.eyebrow}>Verification / Test the failure cases</p><h2 id="verification-heading">What happens<br /><span>when things go wrong?</span></h2><p>Each earlier decision has a failure it must prevent: an invented due date, an old edit overwriting new work, or a demo that appears ready after provisioning fails.</p></header>
        <div className={styles.assertions} aria-label="Representative implemented test protections" data-scene>
          <div><span className={styles.assertionSymbol} aria-hidden="true">≠</span><span className={styles.assertionMark}>Evergreen / meaning</span><p>Applied for 14+ days. <br />No saved follow-up date.</p><strong>Review suggested; no due date invented.</strong><a href="#proof-meaning">Inspect meaning tests ↓</a></div>
          <div><span className={styles.assertionSymbol} aria-hidden="true">⊣</span><span className={styles.assertionMark}>Northwind / newer edit</span><p>Tab B sends version 1. <br />The record is already version 2.</p><strong>HTTP 409; version 2 survives.</strong><a href="#proof-state">Inspect write tests ↓</a></div>
          <div><span className={styles.assertionSymbol} aria-hidden="true">↩</span><span className={styles.assertionMark}>Demo / failed seed</span><p>An injected seed failure interrupts workspace creation.</p><strong>FAILED + 503; no session returned.</strong><a href="#proof-recovery">Inspect failure tests ↓</a></div>
        </div>
        <aside className={styles.qualification} aria-label="Dated executed verification"><div><span className={styles.smallLabel}>Executed / Oct 7, 2026 UTC / 0ef61b7</span><strong><span aria-hidden="true">✓</span> Five quality jobs passed.</strong><p>Checks, builds, artifact probes, and infrastructure synthesis. CI qualification is not deployment.</p></div><SourceLink href={evidence.run}>Inspect run #74</SourceLink></aside>

        <section className={styles.reflection} id="limits" aria-labelledby="limits-heading">
          <div data-scene>
            <p className={styles.eyebrow}>The reflection</p>
            <h2 id="limits-heading">From product rules<br /><span>to production evidence.</span></h2>
            <p>Home makes saved commitments visible. The same care applies to a release. A real browser opened a fictional workspace, navigated through its records and Analytics, then refreshed into the same workspace without using another reservation.</p>
            <p>The smoke establishes that the hosted workflow worked on December 14, 2026. Candidate outcomes remain unmeasured.</p>
          </div>
          <aside id="future" aria-labelledby="future-heading">
            <span className={styles.plannedLabel}>Production verification · Dec 14, 2026</span>
            <h3 id="future-heading">A bounded public Demo on AWS</h3>
            <dl className={styles.readinessLedger}>
              <div><dt>Runtime</dt><dd>Amplify serves React. API Gateway invokes FastAPI on Lambda, with owner-scoped DynamoDB storage and Cognito for existing Personal Accounts.</dd></div>
              <div><dt>Release</dt><dd>Protected GitHub checks and separate CDK environments support deliberate publication.</dd></div>
              <div><dt>Operations</dt><dd>Finite admission, CloudWatch alarms and SNS email support a supervised opening and manual renewal.</dd></div>
            </dl>
            <SourceLink href={`${hireFlux.repository}/blob/main/ARCHITECTURE.md#deployed-topology`}>Deployed architecture diagram</SourceLink>
            {' · '}
            <SourceLink href={`${hireFlux.repository}/blob/main/docs/portfolio/case-study.md`}>Full engineering case study</SourceLink>
          </aside>
        </section>
        <HireFluxNotebook />
        <footer className={styles.closing} data-scene><span className={styles.eyebrow}>The work is open for inspection</span><h2>Let’s talk<br /><span>engineering.</span></h2><div><a href={`mailto:${site.email}`}>Talk about HireFlux <span aria-hidden="true">↗</span></a><SourceLink href={hireFlux.repository}>Explore the code</SourceLink><a href="/#work">Back to selected work</a></div></footer>
      </section>
    </div>
  </article>
}
