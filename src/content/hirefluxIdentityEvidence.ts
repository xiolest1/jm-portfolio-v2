import { captureRevision } from './hirefluxPresentation'
import { hireFlux } from './projects'

const acceptance = 'e05b320dddcf155ebabab6c379ded362ae8a20ff'
const source = (path: string, revision = captureRevision) => `${hireFlux.repository}/blob/${revision}/${path}`

export const identityEvidence = {
  credentials: source('backend/src/hireflux_backend/api/dependencies.py'),
  cognito: source('backend/src/hireflux_backend/auth/cognito.py'),
  session: source('docs/adr/0006-frontend-workspace-session-boundary.md'),
  sessionTests: source('frontend/src/auth/WorkspaceSession.test.tsx'),
  demo: source('backend/src/hireflux_backend/application/demo_sessions.py'),
  demoTests: source('backend/tests/integration/test_demo_sessions.py'),
  registration: source('docs/personal-account-registration.md', acceptance),
  privacy: source('docs/security-and-privacy.md', acceptance),
  export: source('docs/data-export.md'),
  erasure: source('docs/adr/0007-durable-workspace-manifest-and-erasure.md'),
  architecture: source('ARCHITECTURE.md#deployed-topology'),
  infrastructure: source('infra/lib/hireflux-stack.ts'),
  infrastructureTests: source('infra/test/stack.test.ts'),
  operations: source('docs/operations.md', acceptance),
  accepted: `${hireFlux.repository}/pull/14`,
}
