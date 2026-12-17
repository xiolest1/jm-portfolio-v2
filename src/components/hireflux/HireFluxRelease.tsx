import { operationsEvidence as evidence } from '../../content/hirefluxOperationsEvidence'
import { SourceLink } from './HireFluxVisuals'
import layout from './HireFluxPresentation.module.css'
import styles from './HireFluxOperations.module.css'

export function HireFluxRelease() {
  return <>
    <section className={layout.scene} id="verification" aria-labelledby="verification-heading">
      <span id="proof" className={layout.alias} />
      <div className={layout.figureLabel}>
        <h3 id="verification-heading">Qualification has distinct stages.</h3>
        <span className={layout.meta}>December 14, 2026 release</span>
      </div>
      <ol className={layout.flow}>
        <li><span className={layout.meta}>01 / Change</span><strong>Protected review</strong><p>Protected PR #7 reviewed changes that merged as <code>e902895</code>.</p></li>
        <li><span className={layout.meta}>02 / Executed CI</span><strong>Source and artifacts</strong><p>Frontend, Python 3.13 and 3.14, a reproducible Linux Lambda package and CDK assertions.</p></li>
        <li><span className={layout.meta}>03 / Published</span><strong>Environment release</strong><p>Amplify published production job 5 and staging job 23.</p></li>
        <li><span className={layout.meta}>04 / Hosted behavior</span><strong>Exercise the actual UI</strong><p>A browser verified the production Demo workflow and reservation accounting.</p></li>
      </ol>
      <p className={layout.proofLine}><a href="#evidence-release">Inspect the dated release records</a></p>
    </section>

    <section className={`${layout.scene} ${styles.incident}`} id="incident" aria-labelledby="incident-title">
      <header className={styles.stack}>
        <p className={layout.eyebrow}>Production investigation / Demo issuance</p>
        <h3 id="incident-title">The denied write stopped Demo issuance.</h3>
        <p className={layout.lead}>Issuing a workspace required reserving capacity and updating the lease counter together. The deployed role could not perform that transaction member.</p>
      </header>
      <div className={styles.incidentSpread}>
        <div className={styles.stack}>
          <h4>Find the missing grant</h4>
          <p>The documented diagnosis traced failed issuance to a missing grant for the lease-counter update. The other grants could not make the reservation succeed.</p>
        </div>
        <figure className={`${layout.atomic} ${styles.failure}`}>
          <p className={layout.eyebrow}>One atomic reservation</p>
          <ul className={layout.atomicMembers}>
            <li><strong>Policy version</strong><span className={layout.small}>Expected version check</span></li>
            <li><strong>Reservation accounting</strong><span className={layout.small}>Reservation and allowance writes</span></li>
            <li className={styles.denied}><strong>Lease counter</strong><span>Permission denied</span></li>
          </ul>
          <p className={styles.atomicEnd}><strong>Transaction failed. No member committed.</strong></p>
          <figcaption>Simplified transaction members. Placement does not show execution order.</figcaption>
        </figure>
        <div className={`${styles.stack} ${styles.fix}`}>
          <h4>Scope the correction</h4>
          <p>Allow <code>UpdateItem</code> on the environment’s workspace table for the lease-counter key family within <code>TransactWriteItems</code>. An infrastructure assertion checks all three boundaries.</p>
          <p><a href="#evidence-incident">Inspect the policy conditions</a></p>
        </div>
        <dl className={styles.receipts} aria-label="Three distinct incident records">
          <div>
            <dt>Source correction</dt>
            <dd><SourceLink href={evidence.repair}>Review the scoped grant and assertion</SourceLink><span className={layout.small}>PR #5 · fix commit <code>41feab0</code></span></dd>
          </div>
          <div>
            <dt>Executed CI</dt>
            <dd><SourceLink href={evidence.repairCI}>Inspect the repair qualification</SourceLink><span className={layout.small}>Merged revision <code>1189bee</code></span></dd>
          </div>
          <div>
            <dt>Hosted behavior</dt>
            <dd><a href="#hosted-check">Review the later hosted browser check</a><span className={layout.small}>December 14, 2026 · separate observation</span></dd>
          </div>
        </dl>
      </div>
      <p className={`${layout.small} ${styles.incidentLimit}`}>Incident duration, affected request volume and first repair deployment time are unverified.</p>
    </section>

    <section className={`${layout.scene} ${styles.frame} ${styles.stack}`} id="hosted-check" aria-labelledby="hosted-check-heading">
      <p className={layout.eyebrow}>Hosted browser check / December 14, 2026</p>
      <h3 id="hosted-check-heading">One reservation across the workflow.</h3>
      <p>A production browser issued one temporary workspace, visited Home, grouped Applications, Application Detail and Analytics, then refreshed into the same workspace. Navigation and refresh used no additional reservations.</p>
      <p className={layout.small}>Separate December 15 check: <a href="#evidence-account">Personal Account registration and email confirmation</a>.</p>
      <p className={layout.proofLine}><SourceLink href={evidence.operations}>Read the dated production record</SourceLink></p>
    </section>

    <div className={layout.handoff}><span className={layout.meta}>To operations</span><p>The qualified release established that the workflow worked. Public access also needed clear operating limits.</p></div>
  </>
}
