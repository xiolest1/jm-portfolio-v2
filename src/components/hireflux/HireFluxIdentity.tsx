import { hireFlux } from '../../content/projects'
import { identityEvidence } from '../../content/hirefluxIdentityEvidence'
import { SourceLink } from './HireFluxVisuals'
import layout from './HireFluxPresentation.module.css'
import styles from './HireFluxIdentity.module.css'

function OwnershipBoundary() {
  return (
    <figure className={`${layout.scene} ${styles.identityMap}`} id="fig-identity">
      <div className={styles.entries}>
        <div className={styles.entry}>
          <span className={layout.meta}>Demo / Temporary</span>
          <strong>Signed Demo identity</strong>
          <p>Issued after the fictional workspace is ready. The server verifies the signature and expiry.</p>
        </div>
        <div className={styles.entry}>
          <span className={layout.meta}>Personal Account / Persistent</span>
          <strong>Cognito identity</strong>
          <p>Managed login uses authorization code and PKCE. FastAPI verifies the Personal Account access token.</p>
        </div>
      </div>
      <svg className={styles.join} aria-hidden="true" viewBox="0 0 150 144" preserveAspectRatio="none">
        <path d="M0 20 H46 Q58 20 58 32 V62 Q58 72 70 72 H142 M0 124 H46 Q58 124 58 112 V82 Q58 72 70 72 M133 65 L143 72 L133 79" />
      </svg>
      <div className={styles.boundaryGroup}>
        <p className={layout.meta}>Authentication establishes identity</p>
        <div className={styles.ownerBoundary}>
          <span className={layout.meta}>Authorization / Server-derived owner</span>
          <h3>Owner-scoped workspace</h3>
          <p>Protected routes derive the owner from the verified identity. The repository uses owner-qualified keys to reach that workspace’s records.</p>
        </div>
      </div>
      <figcaption>Both credentials converge on the same authorization rule. Each identity sees its own records. <a href="#evidence-identity">Inspect the identity evidence</a>.</figcaption>
    </figure>
  )
}

function SessionIsolation() {
  return (
    <div className={`${layout.scene} ${styles.split}`} id="fig-session" aria-labelledby="session-heading">
      <div className={styles.tight}>
        <p className={layout.eyebrow}>Browser session boundary</p>
        <h3 id="session-heading">A late response belongs to its old workspace.</h3>
        <p>An identity change advances the session generation. The client cancels outstanding queries and clears the old cache. Results still have to match the current context before they can update the workspace.</p>
      </div>
      <ol className={styles.branches}>
        <li><strong>01 · Old request starts</strong><p>The client associates it with the original generation.</p></li>
        <li><strong>02 · Workspace changes</strong><p>The new session gets a new generation and a fresh cache.</p></li>
        <li><strong>03 · Old response arrives</strong><p>The client discards the stale result. Server authorization remains a separate check.</p></li>
      </ol>
    </div>
  )
}

function DemoProvisioning() {
  return (
    <section className={`${layout.scene} ${styles.retryFrame}`} id="demo-lifecycle" aria-labelledby="recovery-title">
      <div className={layout.figureLabel}>
        <h3 id="recovery-title">A lost response can recover the same Demo.</h3>
        <span className={layout.meta}>Provisioning / Retry</span>
      </div>
      <ol className={`${layout.flow} ${styles.retryFlow}`}>
        <li><span className={layout.meta}>01</span><strong>Provision fictional data</strong><p>The workspace must reach READY before a usable session is returned.</p></li>
        <li><span className={layout.meta}>02</span><strong>The reply is lost</strong><p>The client repeats the request with the same key.</p></li>
        <li><span className={layout.meta}>03</span><strong>Recover READY and unexpired</strong><p>A qualifying retry returns the original workspace identity and expiry without using another reservation.</p></li>
      </ol>
      <p className={styles.note}>
        A seed failure yields no usable session. An expired or otherwise ineligible workspace cannot be recovered this way. The signed Demo session expires independently of admission for new workspaces. <a href="#proof-recovery">Inspect retry and failure evidence</a>.
      </p>
    </section>
  )
}

function AccountLifecycle() {
  return (
    <div className={`${layout.scene} ${styles.split}`} id="fig-account" aria-labelledby="account-heading">
      <div className={styles.stack}>
        <p className={layout.eyebrow}>Personal Account lifecycle</p>
        <h3 id="account-heading">Persistent data needs an exit path.</h3>
        <p>Registration uses admission checks and email confirmation. After sign-in, the application callback exchanges the code and bootstraps a workspace for the verified Cognito subject.</p>
        <p className={layout.small}>The December 15 acceptance recorded hosted signup, confirmation and arrival at the persistent workspace. <a href={hireFlux.demo}>Check current access in HireFlux</a>.</p>
      </div>
      <div className={styles.stack}>
        <p>Returning users can export their application list as CSV. Bounded workspace JSON export and account deletion require recent authentication.</p>
        <p>Erasure checks ownership and the workspace manifest, guards concurrent writes, verifies live removal, and then finalizes the Cognito identity. An uncertain provider outcome leaves minimal reconciliation state.</p>
        <p className={layout.small}>Expired Demo credentials stop granting access independently of asynchronous DynamoDB TTL cleanup. Persistent workspace records follow a separate lifecycle. Backup, log and downloaded export copies follow separate lifetimes. <a href="#evidence-account">Review the privacy boundaries</a>.</p>
      </div>
    </div>
  )
}

export function HireFluxIdentity() {
  return (
    <section className={layout.chapter} id="identity" aria-labelledby="identity-heading">
      <div className={layout.page}>
        <header className={`${layout.chapterHead} ${styles.chapterHead}`}>
          <p className={layout.eyebrow}>03 / Identity and Trust</p>
          <h2 id="identity-heading">Two identities. One ownership rule.</h2>
          <p className={layout.lead}>A visitor can explore a temporary Demo. A Personal Account can keep a workspace. Both paths pass through the same server-side ownership rule.</p>
        </header>
        <OwnershipBoundary />
        <SessionIsolation />
        <DemoProvisioning />
        <AccountLifecycle />
        <div className={layout.handoff} id="handoff-production">
          <span className={layout.meta}>To production</span>
          <p>Those application boundaries rely on a different set of permissions once the system is deployed.</p>
        </div>
      </div>
    </section>
  )
}

export function IdentityEvidence() {
  return (
    <>
      <details className={styles.evidenceDetail} id="evidence-identity">
        <summary>Identity checks and browser isolation <span>Source · Tests</span></summary>
        <p>FastAPI verifies the presented credential. For Personal Accounts, the configured token checks and provider binding establish the Cognito subject; the server derives the owner rather than taking one from the request body. PKCE binds the code exchange to the initiating login. Browser generation checks suppress old results and callbacks across identity changes.</p>
        <p className={layout.proofLine}>
          <SourceLink href={identityEvidence.credentials}>Credential routing source</SourceLink>
          <SourceLink href={identityEvidence.cognito}>Access-token verification</SourceLink>
          <SourceLink href={identityEvidence.session}>Session boundary ADR</SourceLink>
          <SourceLink href={identityEvidence.sessionTests}>Session isolation tests</SourceLink>
        </p>
      </details>
      <details className={styles.evidenceDetail} id="evidence-account">
        <summary>Registration, export and erasure <span>Source · Dated hosted evidence</span></summary>
        <p>Admission and email controls can stop registration requests when capacity or accounting cannot be confirmed. The hosted milestone verifies signup and confirmation for the fixture; it does not establish an ongoing registration state or a hosted erasure exercise.</p>
        <p>JSON export is a bounded workspace copy, not a transactional snapshot or an infrastructure archive. A workspace freeze prevents supported durable writes during erasure. The live data is strongly verified before provider finalization. The deletion record prevents accidental recreation and supports reconciliation; backup and log retention are separate.</p>
        <p className={layout.proofLine}>
          <SourceLink href={identityEvidence.registration}>Registration safeguards</SourceLink>
          <SourceLink href={identityEvidence.accepted}>December 15 acceptance</SourceLink>
          <SourceLink href={identityEvidence.export}>Export contract</SourceLink>
          <SourceLink href={identityEvidence.erasure}>Erasure decision</SourceLink>
          <SourceLink href={identityEvidence.privacy}>Privacy and retention scope</SourceLink>
        </p>
      </details>
    </>
  )
}
