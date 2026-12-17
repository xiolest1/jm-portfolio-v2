import { hireFlux } from './projects'
import { captureRevision } from './hirefluxPresentation'

export const releaseRevision = 'e902895a46e966e43471a3028d0e068b1bc7ae53'
export const acceptanceRevision = 'e05b320dddcf155ebabab6c379ded362ae8a20ff'
const repairRevision = '41feab0fba7f83f1c404918fc246cc0ecf2c6ef7'
const root = hireFlux.repository
const source = (revision: string, path: string) => `${root}/blob/${revision}/${path}`

export const operationsEvidence = {
  release: `${root}/commit/${releaseRevision}`,
  releaseReview: `${root}/pull/7`,
  releaseCI: `${root}/actions/runs/49241863891`,
  workflow: source(releaseRevision, '.github/workflows/quality.yml'),
  repair: `${root}/pull/5`,
  repairCI: `${root}/actions/runs/49174666898`,
  policy: source(repairRevision, 'infra/lib/backend/backend-api.ts'),
  policyTests: source(repairRevision, 'infra/test/backend.test.ts'),
  operations: source(acceptanceRevision, 'docs/operations.md'),
  admission: source(captureRevision, 'docs/production-admission-readiness.md'),
  admissionTests: source(captureRevision, 'backend/tests/integration/test_demo_admission.py'),
  renewal: source(captureRevision, 'docs/demo-renewal.md'),
  renewalTests: source(captureRevision, 'backend/tests/unit/test_demo_renewal.py'),
  registration: source(captureRevision, 'docs/personal-account-registration.md'),
  restore: source(acceptanceRevision, 'docs/operations.md#recovery-evidence'),
  acceptance: `${root}/pull/14`,
  roadmap: source(acceptanceRevision, 'docs/roadmap.md'),
  projectCaseStudy: source(acceptanceRevision, 'docs/portfolio/case-study.md'),
}
