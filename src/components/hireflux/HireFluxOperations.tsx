import { hireFlux } from '../../content/projects'
import { site } from '../../content/site'
import { SourceLink } from './HireFluxVisuals'
import layout from './HireFluxPresentation.module.css'
import styles from './HireFluxOperations.module.css'

export function HireFluxOperations() {
  return (
    <section className={layout.chapter} id="operations" aria-labelledby="operations-heading">
      <div className={layout.page}>
        <header className={layout.chapterHead}>
          <p className={layout.eyebrow}>05 / Operating HireFlux</p>
          <h2 id="operations-heading">Keep public access bounded.</h2>
          <p className={layout.lead}>A public launch needs limits the application can enforce. Admission governs access. Monitoring, recovery and owner controls define how the service can be maintained.</p>
        </header>

        <figure className={layout.scene} id="fig-admission" aria-labelledby="admission-heading">
          <div className={layout.figureLabel}>
            <h3 id="admission-heading">Two lifetimes serve different purposes.</h3>
            <span className={layout.meta}>Dated policy / Dec 15, 2026</span>
          </div>
          <dl className={styles.lifetimes}>
            <div className={styles.lease}>
              <dt><span className={layout.meta}>Admission lease</span><strong>Up to seven days</strong></dt>
              <dd>New reservations require an open, unexpired lease with capacity. The accepted limits were 15 per lease, five per UTC day and one per minute. The transaction checks policy and updates accounting together.</dd>
            </div>
            <div className={styles.session}>
              <dt><span className={layout.meta}>Issued Demo session</span><strong>24 hours</strong></dt>
              <dd>Issued signed access follows its own expiry when admission closes or renews. Storage cleanup happens independently and can occur later.</dd>
            </div>
          </dl>
          <figcaption>Conceptual lifetimes shown independently. <a href="#evidence-admission">Inspect admission accounting and retry scope</a>.</figcaption>
        </figure>

        <section className={`${layout.scene} ${styles.guard}`} id="fig-renewal" aria-labelledby="renewal-heading">
          <div className={styles.stack}>
            <p className={layout.eyebrow}>Guarded renewal</p>
            <h3 id="renewal-heading">Evaluate first. Replace only when eligible.</h3>
            <p>EventBridge invokes a separate renewal Lambda. The evaluation checks owner enrollment, the exact policy, lease and counters, liveness, alarms, notifications and financial signals.</p>
            <p className={layout.small}>Liveness establishes an API response. Database readiness requires separate evidence. The owner can disarm renewal while a lease is active.</p>
          </div>
          <div className={styles.stack}>
            <div className={styles.eligible}>
              <p className={layout.meta}>If eligible</p>
              <p><strong>Replace the expiring lease conditionally.</strong> The write checks both the lease and the owner record. Exhaustion alone cannot refill capacity.</p>
            </div>
            <div className={styles.held}>
              <p className={layout.meta}>If deferred or blocked</p>
              <p><strong>Keep the existing expiry.</strong> Missing required evidence can block renewal. A stale delivery cannot override an owner stop.</p>
            </div>
            <p className={`${layout.small} ${styles.pending}`}><strong>December 15 baseline:</strong> deployed and armed. First unattended outcome pending in the accepted record. <a href="#evidence-renewal">Inspect eligibility and evidence</a>.</p>
          </div>
        </section>

        <section className={`${layout.scene} ${styles.registration}`} aria-labelledby="registration-ops-heading">
          <h3 id="registration-ops-heading">Keep registration within its allowances.</h3>
          <p>Separate quotas reserve Cognito email headroom. A failed accounting transaction stops the affected operation. Returning-user sign-in is separate. <a href="#evidence-registration-ops">Inspect the registration scope</a>.</p>
        </section>

        <div className={`${layout.scene} ${layout.dataPair} ${styles.operatingPair}`} id="fig-ops">
          <section className={styles.stack} id="fig-monitoring" aria-labelledby="monitoring-heading">
            <p className={layout.eyebrow}>Detection</p>
            <h3 id="monitoring-heading">Alert on operating signals.</h3>
            <p>CloudWatch monitors API server errors, Lambda errors and throttles, and DynamoDB errors and throttling. A production alarm reached its SNS email recipient in a documented test.</p>
            <p className={layout.small}>Maintenance reviews include renewal evidence, alarm history and notification readiness. Future delivery needs its own observations.</p>
            <p className={layout.proofLine}><a href="#evidence-monitoring">Inspect the notification record</a></p>
          </section>
          <section className={styles.stack} id="fig-recovery" aria-labelledby="recovery-heading">
            <p className={layout.eyebrow}>Recovery exercise</p>
            <h3 id="recovery-heading">Restore into a separate target.</h3>
            <ol className={styles.restoreSteps}>
              <li>Four fictional records</li><li>Backup and separate restore</li><li>Verify records and configuration</li>
            </ol>
            <p>The exercise left the live table binding in place. Production failover, recovery time and point objectives, and Cognito recovery remain unmeasured.</p>
            <p className={layout.proofLine}><a href="#evidence-restore">Inspect the isolated exercise</a></p>
          </section>
        </div>

        <section className={`${layout.scene} ${styles.frame}`} id="fig-cost" aria-labelledby="cost-heading">
          <div className={layout.figureLabel}>
            <h3 id="cost-heading">Budget, estimate, and bill are different records.</h3>
            <span className={layout.meta}>December 15 baseline</span>
          </div>
          <dl className={styles.costs}>
            <div><dt>Production monthly budget</dt><dd>$30</dd></div>
            <div><dt>Staging monthly budget</dt><dd>$10</dd></div>
            <div><dt>Estimated added fixed monthly cost</dt><dd>≈ $0.45</dd></div>
          </dl>
          <p className={`${layout.small} ${styles.costNote}`}>Budgets support review and notifications. They can lag charges and do not cap them. The estimate covers renewal and registration safeguards and excludes existing infrastructure and usage charges. <a href="#evidence-cost">Read the cost scope</a>.</p>
        </section>

        <div className={layout.handoff}>
          <span className={layout.meta}>To the Notebook</span>
          <p>The original development and launch scope is complete. The evidence records show what was built, checked, deployed and observed.</p>
          <a className={styles.chapterReturn} href="#chapter-index">Jump to another chapter</a>
        </div>
      </div>
    </section>
  )
}

export function HireFluxConclusion() {
  return (
    <section className={`${layout.chapter} ${styles.conclusion}`} id="limits" aria-labelledby="limits-heading">
      <div className={`${layout.page} ${styles.stack}`}>
        <p className={layout.eyebrow}>Final acceptance / December 15, 2026</p>
        <h2 id="limits-heading">Built. Qualified. In stable maintenance.</h2>
        <p className={layout.lead}>HireFlux went from a candidate workspace to a hosted application with a verified browser workflow and defined operating responsibilities.</p>
        <p>HireFlux is Joan Morillo’s personal software project. The original scope was accepted and moved into ERA IV, with ongoing reviews of health, access, alerts and costs. Sustained availability, candidate outcomes and end-to-end recovery remain outside the evidence shown here.</p>
        <section className={styles.maintenance} id="future" aria-labelledby="future-heading">
          <h3 id="future-heading">Maintenance evidence</h3>
          <p className={layout.small}>The accepted record leaves the first unattended renewal pending. <a href="#evidence-completion">Inspect the acceptance and ongoing responsibilities</a> or <a href="#sources">return to the Engineering Notebook</a>.</p>
        </section>
        <div className={layout.actions}>
          <a className={layout.primary} href={hireFlux.demo}>Visit HireFlux <span aria-hidden="true">↗</span></a>
          <SourceLink href={hireFlux.repository}>View repository</SourceLink>
          <a href="/#work">Return to selected work</a>
          <a href={`mailto:${site.email}`}>Contact Joan</a>
        </div>
      </div>
    </section>
  )
}
