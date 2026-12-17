import { useId, useState } from 'react'
import { presentationEvidence } from '../../content/hirefluxPresentation'
import { SourceLink } from './HireFluxVisuals'
import styles from './HireFluxPresentation.module.css'

const requestPath = [
  { layer: 'Client', title: 'React workspace', description: 'Requests Home through the API client.' },
  { layer: 'Contract', title: 'FastAPI route', description: 'Validates requests and passes verified identity to the service.' },
  { layer: 'Rule', title: 'Application and domain', description: 'Derive the cue from recorded state and explicit policy.' },
  { layer: 'Data', title: 'Repository → DynamoDB', description: 'Reads owner-qualified records through the adapter.' },
] as const

function ApplicationFlow() {
  return (
    <figure className={styles.scene} id="system" aria-labelledby="system-heading">
      <div className={styles.figureLabel}>
        <h3 id="system-heading">From the record to Home</h3>
        <span className={styles.meta}>Logical architecture</span>
      </div>
      <ol className={styles.flow} aria-label="Request and record lookup">
        {requestPath.map(({ layer, title, description }, index) => (
          <li key={layer}>
            <span className={styles.meta}>0{index + 1} / {layer}</span>
            <strong>{title}</strong>
            <p>{description}</p>
          </li>
        ))}
      </ol>
      <p className={styles.response}>
        <span className={styles.meta}>← Response</span> The API returns the server-derived action. Zod validates the response shape before React renders it.
      </p>
      <figcaption>
        This is a logical request and response view. <a href="#layer-detail">Inspect the application boundaries</a>.
      </figcaption>
      <details className={styles.layerDetail} id="layer-detail">
        <summary>Routes translate. Services own rules. Repositories isolate storage.</summary>
        <p>Form state helps construct a request. The backend validates the request, applies business rules, and authorizes owner-scoped access. The repository enforces write conditions against canonical state. Frontend response validation protects the rendering boundary.</p>
        <p className={styles.proofLine}>
          <SourceLink href={presentationEvidence.client}>Client response validation</SourceLink>
          <SourceLink href={presentationEvidence.architecture}>Architecture source</SourceLink>
          <a href="#evidence-system">Historical system evidence</a>
        </p>
      </details>
    </figure>
  )
}

function DataCorrectness() {
  return (
    <div className={`${styles.dataPair} ${styles.scene}`} id="fig-data">
      <div className={styles.stack}>
        <p className={styles.eyebrow}>Persistence</p>
        <h3>One canonical record, specific read views.</h3>
        <p>Owner-qualified keys constrain access to the workspace. A defined mutation can update its canonical record, activity and required projections in one transaction. The item set depends on the operation.</p>
        <p>Status changes use dedicated lifecycle rules. Derived index reads can lag, so the canonical expected-version condition protects the write.</p>
      </div>
      <figure className={styles.atomic}>
        <p className={styles.eyebrow}>Illustrative mutation</p>
        <ul className={styles.atomicMembers} aria-label="Members of one transaction in this example">
          <li><strong>Canonical record</strong><span className={styles.small}>Version condition</span></li>
          <li><strong>Activity</strong><span className={styles.small}>Required entry</span></li>
          <li className={styles.derived}><strong>Projection</strong><span className={styles.small}>When required</span></li>
        </ul>
        <figcaption>One atomic group for this example. <a href="#evidence-correctness">Review the data contracts</a>.</figcaption>
      </figure>
    </div>
  )
}

const operations = [
  {
    id: 'read', number: '01', control: 'Both read', status: 'Start', heading: 'Both read version 1',
    description: 'Neither editor has submitted a write.',
    check: ['Editors hold', 'A: v1 · B: v1'],
    stored: 'v1 → v1',
    announcement: 'Stored record remains version 1.',
  },
  {
    id: 'save', number: '02', control: 'First save', status: 'Accepted', heading: 'A saves version 2',
    description: 'A’s version matches. The conditional write commits.',
    check: ['Version check', 'Expected v1 = stored v1'],
    stored: 'v1 → v2',
    announcement: 'Condition matches. Stored record advances to version 2.',
  },
  {
    id: 'stale', number: '03', control: 'Stale save', status: 'Conflict', heading: 'B receives HTTP 409',
    description: 'B’s version is stale. The conditional write is rejected.',
    check: ['Version check', 'Expected v1 ≠ stored v2'],
    stored: 'v2 → v2',
    announcement: 'Condition fails. Version 2 remains stored.',
  },
] as const

type Operation = (typeof operations)[number]

function VersionedWriteComparison() {
  const name = useId()
  const [inspection, setInspection] = useState<Operation | null>(null)
  const selected = inspection?.id ?? 'stale'

  return (
    <figure className={`${styles.comparison} ${styles.scene}`} id="concurrency" aria-labelledby="comparison-heading">
      <div className={styles.figureLabel}>
        <h3 id="comparison-heading">Two editors start at version 1.</h3>
        <span className={styles.meta}>Versioned write · Contract illustration</span>
      </div>
      <fieldset className={styles.compareControls}>
        <legend>Inspect an operation</legend>
        <div className={styles.compareOptions}>
          {operations.map(operation => (
            <label key={operation.id}>
              <input
                type="radio"
                name={name}
                value={operation.id}
                checked={selected === operation.id}
                aria-controls={`${name}-${operation.id}`}
                onChange={() => setInspection(operation)}
              />
              <span className={styles.controlNumber} aria-hidden="true">{operation.number}</span> {operation.control}
            </label>
          ))}
        </div>
      </fieldset>
      <ol className={styles.compareSteps} aria-label="The complete versioned write sequence">
        {operations.map(operation => (
          <li key={operation.id} id={`${name}-${operation.id}`} className={styles.compareStep} data-operation={operation.id} data-inspected={selected === operation.id}>
            <div className={styles.stepHeading}>
              <span className={styles.meta}>{operation.number} / {operation.status}</span>
              <span className={styles.stepMark} aria-hidden="true">In focus</span>
            </div>
            <h4>
              {operation.id === 'save' && <span aria-hidden="true">✓ </span>}
              {operation.id === 'stale' && <span aria-hidden="true">× </span>}
              {operation.heading}
            </h4>
            <p>{operation.description}</p>
            <dl>
              <dt>{operation.check[0]}</dt><dd>{operation.check[1]}</dd>
              <dt>Stored version</dt><dd>{operation.stored}</dd>
            </dl>
          </li>
        ))}
      </ol>
      <div className={styles.outcome}>
        <span className={styles.meta}>Canonical record / Final outcome</span>
        <strong>Version 2 survives.</strong>
        <p>The stale edit never commits. Read fresh state before deciding whether to retry.</p>
      </div>
      <span className={styles.srOnly} role="status">{inspection?.announcement}</span>
      <figcaption>Illustrative contract states. <a href="#proof-state">Inspect the versioned-write evidence</a>.</figcaption>
    </figure>
  )
}

export function HireFluxEngineering() {
  return (
    <section className={styles.chapter} id="engineering" aria-labelledby="engineering-heading">
      <div className={styles.page}>
        <span id="state-correctness" className={styles.alias} />
        <header className={styles.chapterHead}>
          <p className={styles.eyebrow}>02 / Engineering Correctness</p>
          <h2 id="engineering-heading">Protect the record behind the cue.</h2>
          <p className={styles.lead}>One saved date gives the system two responsibilities. Derive the right action, and protect the record when two edits collide.</p>
        </header>
        <ApplicationFlow />
        <DataCorrectness />
        <VersionedWriteComparison />
        <div className={styles.handoff}>
          <span className={styles.meta}>To identity</span>
          <p>Preserving a record also means knowing whose record a request may access.</p>
        </div>
      </div>
    </section>
  )
}
