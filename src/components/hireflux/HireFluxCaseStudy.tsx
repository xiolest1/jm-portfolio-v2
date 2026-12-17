import { useRef } from 'react'
import { HireFluxDeployment } from './HireFluxDeployment'
import { HireFluxIdentity } from './HireFluxIdentity'
import { HireFluxEngineering } from './HireFluxEngineering'
import { HireFluxNavigation } from './HireFluxNavigation'
import { HireFluxOperations, HireFluxConclusion } from './HireFluxOperations'
import { HireFluxNotebook } from './HireFluxNotebook'
import { HireFluxOpening, HireFluxProduct } from './HireFluxProduct'
import presentation from './HireFluxPresentation.module.css'
import styles from './HireFluxCaseStudy.module.css'

export function HireFluxCaseStudy() {
  const article = useRef<HTMLElement>(null)
  return <article ref={article} className={presentation.caseStudy} aria-label="HireFlux engineering case study">
    <HireFluxOpening />
    <HireFluxNavigation article={article} />
    <HireFluxProduct />
    <HireFluxEngineering />
    <HireFluxIdentity />
    <HireFluxDeployment />
    <HireFluxOperations />

    <div className={styles.legacy}>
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

      <HireFluxNotebook />
    </div>
    <HireFluxConclusion />
  </article>
}
