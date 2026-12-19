import { notebook, type NotebookEntry } from '../../content/hirefluxCaseStudy'
import { caseChapters } from '../../content/hirefluxPresentation'
import { record, source } from '../../content/hirefluxSources'
import { SourceLink } from './HireFluxVisuals'
import layout from './HireFluxPresentation.module.css'
import styles from './HireFluxNotebook.module.css'

function Finding({ note }: { note: NotebookEntry }) {
  return (
    <details id={note.id} data-claim={note.claim} className={styles.entry}>
      <summary>
        <strong>{note.finding}</strong>
        <span className={layout.meta}>{note.classification}</span>
        <span aria-hidden="true" className={styles.mark} />
      </summary>
      <div className={styles.detail}>
        {note.scope.map(({ id, text }) => <p id={id} key={text}>{text}</p>)}
        <p className={layout.small}>{note.limit}</p>
        <p className={layout.proofLine}>
          {note.sources.map(([label, href]) => href.startsWith('#')
            ? <a key={href} href={href}>{label}</a>
            : <SourceLink key={href} href={href}>{label}</SourceLink>)}
        </p>
      </div>
    </details>
  )
}

function HistoricalRecord() {
  return (
    <section className={styles.history} aria-labelledby="notebook-proof-heading">
      <h3 id="notebook-proof-heading">Historical record</h3>
      <div className={styles.archive}>
        <div id="investigation">
          <strong id="investigation-heading">Original product investigation</strong>
          <p>In September, four Home surfaces competed to tell the candidate what to do next. <a href="#evidence-problem">Inspect the investigation</a>.</p>
        </div>
        <div id="decision-model">
          <strong>Original design alternatives</strong>
          <p>Only a recorded commitment could justify a focal deadline. <SourceLink href={source('docs/home-stage-3-visual-composition-research.md', 'home')}>Compare the three layouts</SourceLink>.</p>
        </div>
        <div id="proof-execution">
          <strong>October qualification</strong>
          <p>Five jobs passed on <code>0ef61b7</code>. <SourceLink href={record('actions/runs/37647631455')}>Inspect run 74</SourceLink> and <a href="#proof-readiness">the pre-launch constraints</a>.</p>
        </div>
        <div>
          <strong>December release and acceptance</strong>
          <p>The <a href="#evidence-incident">permission fix</a> preceded the <a href="#hosted-check">hosted check</a> and <a href="#evidence-completion">maintenance handoff</a>.</p>
        </div>
      </div>
    </section>
  )
}

export function HireFluxNotebook() {
  return (
    <section id="sources" className={layout.chapter} aria-labelledby="sources-heading">
      <div className={layout.page}>
        <header className={layout.chapterHead}>
          <p className={layout.eyebrow}>Engineering Notebook / Evidence index</p>
          <h2 id="sources-heading">Inspect the work behind each decision.</h2>
          <div>
            <p className={layout.lead}>
              Open a finding to inspect its source, test, release or operating record.{' '}
              <a className={styles.indexLink} href="#chapter-index">Chapter index</a>
            </p>
            <p className={layout.small}>
              I used AI tools to assist implementation and reviewed the resulting changes against the project’s requirements.
            </p>
          </div>
        </header>
        {caseChapters.map(({ id, label }) => id !== 'sources' && (
          <section key={id} className={styles.group} aria-labelledby={`note-${id}`}>
            <h3 id={`note-${id}`}>{label}</h3>
            {notebook[id].map(note => <Finding key={note.id} note={note} />)}
          </section>
        ))}
        <HistoricalRecord />
      </div>
    </section>
  )
}
