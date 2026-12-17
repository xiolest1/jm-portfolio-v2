import { identityEvidence } from '../../content/hirefluxIdentityEvidence'
import { HireFluxRelease } from './HireFluxRelease'
import { SourceLink } from './HireFluxVisuals'
import layout from './HireFluxPresentation.module.css'
import styles from './HireFluxIdentity.module.css'

const servicePaths = [
  { label: 'SPA / Hosting', title: 'Amplify Hosting', text: 'Serves the React and TypeScript application to the browser.' },
  { label: 'Request / Data', title: 'API Gateway → Lambda · FastAPI → DynamoDB', text: 'The HTTP API invokes FastAPI on Lambda. Its adapter accesses owner-scoped DynamoDB records.' },
  { label: 'Personal Account / Identity', title: 'Cognito', text: 'Handles managed sign-in. FastAPI verifies the resulting access token before applying workspace authorization.' },
] as const

export function HireFluxDeployment() {
  return (
    <section className={layout.chapter} id="production" aria-labelledby="production-heading">
      <div className={layout.page}>
        <header className={layout.chapterHead}>
          <p className={layout.eyebrow}>04 / Into Production</p>
          <h2 id="production-heading">Prove it in the deployed environment.</h2>
          <p className={layout.lead}>Local development established the application rules. Separate staging and production environments made the hosted system independently checkable.</p>
        </header>
        <figure className={`${layout.scene} ${styles.topology}`} id="fig-deployment" aria-labelledby="topology-heading">
          <div className={layout.figureLabel}>
            <h3 id="topology-heading">Where HireFlux runs</h3>
            <span className={layout.meta}>AWS deployment topology</span>
          </div>
          <div className={styles.entry}>
            <strong>Candidate browser</strong>
            <p>Loads the SPA, calls the HTTP API, and uses Cognito for Personal Account sign-in.</p>
          </div>
          <ul className={styles.servicePaths} aria-label="Deployment paths from the browser">
            {servicePaths.map(({ label, title, text }) => (
              <li className={styles.node} key={label}>
                <span className={layout.meta}>{label}</span>
                <strong>{title}</strong>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <p className={styles.note}>CDK synthesizes CloudFormation for each environment. The dated deployment record establishes publication.</p>
          <dl className={styles.environments} aria-label="Deployment environments" id="deployment-environments">
            <div><dt>Staging</dt><dd>Dedicated hosting, API, runtime, Cognito and workspace table for qualification.</dd></div>
            <div><dt>Production</dt><dd>Separate copies of those resources, with production policy.</dd></div>
          </dl>
          <figcaption>
            This shows resource separation. Managed hosting and one packaged backend simplify the deployment shape. Provider dependencies and Lambda packaging still need qualification. <a href="#system">See the logical application view</a>.
          </figcaption>
          <details className={styles.topologyEvidence} id="evidence-deployment">
            <summary>Infrastructure source, assertions and deployment record</summary>
            <p className={layout.proofLine}>
              <SourceLink href={identityEvidence.architecture}>Deployed topology</SourceLink>
              <SourceLink href={identityEvidence.infrastructure}>CDK definition</SourceLink>
              <SourceLink href={identityEvidence.infrastructureTests}>Infrastructure assertions</SourceLink>
              <SourceLink href={identityEvidence.operations}>Dated deployment record</SourceLink>
            </p>
          </details>
        </figure>
        <HireFluxRelease />
      </div>
    </section>
  )
}
