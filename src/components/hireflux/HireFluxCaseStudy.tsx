import { useRef } from 'react'
import { HireFluxDeployment } from './HireFluxDeployment'
import { HireFluxIdentity } from './HireFluxIdentity'
import { HireFluxEngineering } from './HireFluxEngineering'
import { HireFluxNavigation } from './HireFluxNavigation'
import { HireFluxOperations, HireFluxConclusion } from './HireFluxOperations'
import { HireFluxNotebook } from './HireFluxNotebook'
import { HireFluxOpening, HireFluxProduct } from './HireFluxProduct'
import presentation from './HireFluxPresentation.module.css'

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
    <HireFluxNotebook />
    <HireFluxConclusion />
  </article>
}
