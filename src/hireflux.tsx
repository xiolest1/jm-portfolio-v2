import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { HireFluxCaseStudy } from './components/hireflux/HireFluxCaseStudy'
import { SiteLayout } from './components/site/SiteLayout'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SiteLayout>
      <HireFluxCaseStudy />
    </SiteLayout>
  </StrictMode>,
)
