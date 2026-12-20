import { hireFlux } from '../../content/projects'
import { captureRevision, productImages, type ProductImage } from '../../content/hirefluxPresentation'
import styles from './HireFluxPresentation.module.css'

const media = '/projects/hireflux-case-study/'

function ProductPicture({ image, priority = false }: { image: ProductImage; priority?: boolean }) {
  const [wide, width, height] = image.wide
  const [narrow, narrowWidth, narrowHeight] = image.narrow

  return (
    <picture>
      <source media="(max-width: 34rem)" srcSet={media + narrow} width={narrowWidth} height={narrowHeight} />
      <img
        src={media + wide}
        width={width}
        height={height}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? undefined : 'async'}
      />
    </picture>
  )
}

function OriginalCapture({ file, children }: { file: string; children: string }) {
  return <a href={media + 'originals/' + file}>{children}</a>
}

export function HireFluxOpening() {
  return (
    <section className={styles.opening} id="overview" aria-labelledby="overview-heading">
      <div className={styles.page}>
        <div className={styles.hero}>
          <div>
            <p className={styles.eyebrow}>Personal project / Joan Morillo</p>
            <h1 id="overview-heading">HireFlux<span>.</span></h1>
            <p className={styles.proposition}>Your job search, in one workspace.</p>
            <p className={styles.summary} id="product-purpose">
              Track applications, interviews, and follow-ups. See what’s due and what’s worth a second look.
            </p>
            <p className={styles.small}>
              I set HireFlux’s product requirements and engineering priorities, reviewed the implementation against them, and accepted the release and maintenance scope.
            </p>
            <p className={styles.hosted}><span aria-hidden="true">◆</span> Hosted on AWS</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#workflow">View walkthrough <span aria-hidden="true">↓</span></a>
              <a href={hireFlux.demo}>Visit HireFlux <span aria-hidden="true">↗</span></a>
              <a href={hireFlux.repository}>Repository <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <figure className={styles.heroFigure} id="fig-home">
            <div className={styles.photoFrame}>
              <p className={styles.photoTag}><span>01 / Home · Action Center</span><span>Fictional workspace</span></p>
              <ProductPicture image={productImages.home} priority />
            </div>
            <figcaption>
              Actual HireFlux UI · fictional fixture · <code>{captureRevision.slice(0, 8)}</code> ·{' '}
              <OriginalCapture file={productImages.home.original}>Full desktop capture</OriginalCapture>
            </figcaption>
          </figure>
        </div>
        <section className={styles.decision} id="action-semantics" aria-labelledby="decision-title">
          <h2 id="decision-title">One decision, two signals.</h2>
          <dl className={styles.commitment}>
            <dt>Saved follow-up</dt>
            <dd>Northwind’s September 26 check-back was recorded. Home marks it overdue on September 29.</dd>
          </dl>
          <dl className={styles.suggestion}>
            <dt>Undated review suggestion</dt>
            <dd>Evergreen has spent time in Applied. Home suggests a review and shows it has no recorded deadline.</dd>
          </dl>
        </section>
      </div>
    </section>
  )
}

export function HireFluxProduct() {
  return (
    <section className={`${styles.chapter} ${styles.product}`} id="workflow" aria-labelledby="workflow-heading">
      <div className={styles.page}>
        <header className={styles.chapterHead}>
          <p className={styles.eyebrow}><span id="product">01 / The Product</span></p>
          <h2 id="workflow-heading">Follow one application.</h2>
          <p className={styles.lead}>Home shows the cue. Grouped Applications shows what needs attention. The opportunity record shows where that cue came from.</p>
        </header>
        <div className={`${styles.productGrid} ${styles.scene}`} id="fig-workspace">
          <figure>
            <div className={styles.figureLabel}>
              <h3>Find it in Applications</h3>
              <span className={styles.meta}>02 / Grouped workspace</span>
            </div>
            <div className={styles.photoFrame}><ProductPicture image={productImages.applications} /></div>
            <figcaption>
              Northwind Robotics appears under “Needs your attention.” Atlas also appears there with a candidate-owned step that still needs a date.{' '}
              <OriginalCapture file={productImages.applications.original}>Full Applications capture</OriginalCapture>.
            </figcaption>
          </figure>
          <figure className={styles.detailFigure}>
            <div className={styles.figureLabel}>
              <h3>Open the record</h3>
              <span className={styles.meta}>03 / Application detail</span>
            </div>
            <div className={styles.photoFrame}><ProductPicture image={productImages.detail} /></div>
            <figcaption>
              The same opportunity is still Applied. Its September 26 check-back is a field on the record.{' '}
              <OriginalCapture file={productImages.detail.original}>Full detail capture</OriginalCapture>.
            </figcaption>
          </figure>
        </div>
        <div className={`${styles.productBreadth} ${styles.scene}`} id="fig-breadth">
          <div className={styles.productSummary}>
            <p className={styles.eyebrow}>04 / History &amp; context</p>
            <h3>See the record and the wider search.</h3>
            <p>Activity keeps the prior change visible. Analytics reports the size of the fictional sample and qualifies the conclusions it can support.</p>
            <p className={styles.small}>Atlas has an undated candidate action. Evergreen is a review suggestion inferred from time in stage. Both lack a deadline, and only Atlas has a recorded action for the candidate.</p>
          </div>
          <figure>
            <div className={styles.photoFrame}><ProductPicture image={productImages.activity} /></div>
            <figcaption>Activity from the same Northwind record.</figcaption>
          </figure>
          <figure className={styles.analyticsEvidence}>
            <div className={styles.photoFrame}><ProductPicture image={productImages.analytics} /></div>
            <figcaption>
              <strong>Analytics · three fictional submissions.</strong> The interface qualifies the small sample.{' '}
              <OriginalCapture file={productImages.analytics.original}>Open full Analytics capture</OriginalCapture>.
            </figcaption>
          </figure>
        </div>
        <p className={styles.proofLine}>
          <a href="#evidence-product">Capture provenance</a>
          <a href="#proof-meaning">Action rules</a>
          <a href="#investigation">Why Home changed</a>
        </p>
        <div className={styles.handoff}>
          <span className={styles.meta}>To correctness</span>
          <p>That cue is only useful if the system preserves the fact behind it.</p>
        </div>
      </div>
    </section>
  )
}
