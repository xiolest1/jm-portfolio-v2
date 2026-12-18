import { record, revisions, source } from './hirefluxSources'

// The incident and hosted check also surface these receipts in the primary story.
export const operationsEvidence = {
  release: record(`commit/${revisions.release}`),
  releaseReview: record('pull/7'),
  releaseCI: record('actions/runs/49241863891'),
  workflow: source('.github/workflows/quality.yml', 'release'),
  repair: record('pull/5'),
  repairCI: record('actions/runs/49174666898'),
  policy: source('infra/lib/backend/backend-api.ts', 'repair'),
  policyTests: source('infra/test/backend.test.ts', 'repair'),
  operations: source('docs/operations.md', 'acceptance'),
  admission: source('docs/production-admission-readiness.md'),
  admissionTests: source('backend/tests/integration/test_demo_admission.py'),
  renewal: source('docs/demo-renewal.md'),
  renewalTests: source('backend/tests/unit/test_demo_renewal.py'),
  restore: source('docs/operations.md#recovery-evidence', 'acceptance'),
  acceptance: record('pull/14'),
  roadmap: source('docs/roadmap.md', 'acceptance'),
  projectCaseStudy: source('docs/portfolio/case-study.md', 'acceptance'),
} as const
