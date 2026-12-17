import { useState, type ReactNode } from 'react'
import styles from './HireFluxCaseStudy.module.css'

export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer">{children}<span aria-hidden="true"> ↗</span><span className={styles.srOnly}> (opens in a new tab)</span></a>
}

export function RetryScene() {
  const [fresh, setFresh] = useState(false)
  return <figure className={styles.retryScene} data-scene data-fresh={fresh}>
    <div className={styles.retryStory}>
      <div className={styles.retryRequest}><span className={styles.smallLabel}>First creation / response lost</span><code>demo-visit-000001</code><strong>Created W1. <br />The reply never arrives.</strong></div>
      <div className={styles.workspaceSeal}><span className={styles.smallLabel}>Already stored</span><strong>W1</strong><span className={styles.readyState}>READY</span><small>Original owner + expiry</small></div>
      <div className={styles.retryReturn} aria-live="polite" aria-atomic="true">
        <span className={styles.smallLabel}>{fresh ? 'New-key visitor' : 'Same-key retry'}</span>
        <code>{fresh ? 'demo-visit-000002' : 'demo-visit-000001'}</code>
        <strong key={String(fresh)}>{fresh ? 'Create W2.' : 'Return W1.'}</strong>
        <p>{fresh ? 'A different owner. W1 stays isolated.' : 'Recover the original identity and expiry.'}</p>
        <div className={styles.newWorkspace} data-visible={fresh} aria-hidden={!fresh}><span aria-hidden="true">↓</span><strong>W2</strong><span>Separate owner + expiry</span></div>
      </div>
      <svg className={styles.retryLoop} viewBox="0 0 1000 220" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d={fresh ? 'M250 65 H400' : 'M250 65 H400 M600 65 H750 M750 145 V175 Q750 200 725 200 H525 Q500 200 500 175 V145'} /></svg>
    </div>
    <div className={styles.retryControls} aria-label="Inspect demo identity behavior"><button type="button" aria-pressed={!fresh} onClick={() => setFresh(false)}>Same key / same workspace</button><button type="button" aria-pressed={fresh} onClick={() => setFresh(true)}>Fresh key / different owner</button></div>
    <figcaption>Contract illustration, not a live session. PROVISIONING precedes seeding; READY and unexpired permits replay. Signed 24-hour expiry denies access; TTL cleanup is eventual. Seed failure never grants a usable session.</figcaption>
  </figure>
}
