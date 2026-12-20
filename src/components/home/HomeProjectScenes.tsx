import { hireFlux } from '../../content/projects'
import styles from './HomeProjectScenes.module.css'

export function HireFluxProductScene() {
  const { wide, narrow } = hireFlux.image
  const media = '/projects/hireflux-case-study/'
  return (
    <figure className={styles.productScene}>
      <a className={styles.captureLink} href={hireFlux.caseStudy + '#workflow'}>
        <picture>
          <source media="(max-width: 34rem)" srcSet={media + narrow[0]} width={narrow[1]} height={narrow[2]} />
          <img src={media + wide[0]} width={wide[1]} height={wide[2]} loading="lazy" decoding="async"
            alt="HireFlux Action Center showing an overdue September 26 follow-up for Northwind Robotics." />
        </picture>
        <span className={styles.captureInvitation}>Follow this application <span aria-hidden="true">→</span></span>
      </a>
      <figcaption>HireFlux Action Center · Local capture with fictional data</figcaption>
    </figure>
  )
}

export function LibraryContributionScene() {
  return (
    <figure className={styles.libraryScene}>
      <div className={styles.libraryProduct}><img src="/projects/library-search.png" alt="Actual Library repository screenshot showing a title search, sorting, and book results with cover images." width="1907" height="904" loading="lazy" decoding="async" /></div>
      <figcaption>Actual application screenshot from the team repository</figcaption>
    </figure>
  )
}

const controlSteps = [
  ['Find the target', 'Camera + feature matching'],
  ['Locate it', 'Position + distance analysis'],
  ['Move toward it', 'Serial steering + motor commands'],
] as const

export function RcControlPath() {
  return (
    <ol className={styles.controlPath} aria-label="RC vehicle signal path">
      {controlSteps.map(([name, detail]) => <li key={name}><strong>{name}</strong><span>{detail}</span></li>)}
    </ol>
  )
}
