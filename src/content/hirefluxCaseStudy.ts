import { caseChapters } from './hirefluxPresentation'
import { operationsEvidence as ops } from './hirefluxOperationsEvidence'
import { record, source } from './hirefluxSources'

type Claim = 'C01' | 'C02' | 'C03' | 'C04' | 'C05' | 'C06' | 'C07' | 'C08' | 'C09' | 'C10' | 'C11' | 'C12' | 'C13' | 'C14' | 'C15'
type Chapter = Exclude<(typeof caseChapters)[number]['id'], 'sources'>

export type NotebookEntry = {
  id: `proof-${string}` | `evidence-${string}` | 'layer-detail'
  claim: Claim
  question: string
  finding: string
  classification: string
  scope: readonly { id?: string; text: string }[]
  limit: string
  sources: readonly (readonly [label: string, href: string])[]
}

// Questions guide editing. Each summary gives the reader the answer before opening.
export const notebook = {
  workflow: [
    {
      id: 'proof-meaning',
      claim: 'C01',
      question: 'Why does time in stage not set a deadline?',
      finding: 'Only a saved date can establish an overdue follow-up.',
      classification: 'Source · Tests',
      scope: [
        { text: 'Home keeps saved follow-ups and interviews dated. A candidate step can stay undated. After 14 days in Applied or Screening, a review suggestion can appear without creating a deadline. A candidate’s own check-back can still be due while waiting on an employer.' },
        { text: 'Home receives up to 100 due follow-ups and five upcoming interviews. Unknown ownership stays unknown. A failed refresh or ownership lookup cannot justify an all-clear.' },
      ],
      limit: 'These are bounded results. Date labels can age across midnight. Search Health applies separate 21/14/9-day patterns.',
      sources: [
        ['Home contract', source('docs/home-implementation-contract.md')],
        ['Server cues', source('backend/src/hireflux_backend/application/insights.py')],
        ['Decision model', source('frontend/src/features/workspace/homeDecisionModel.ts')],
        ['Model tests', source('frontend/src/features/workspace/homeDecisionModel.test.ts')],
        ['Date tests', source('backend/tests/unit/test_dashboard_timezone.py#L192-L225')],
      ],
    },
    {
      id: 'evidence-product',
      claim: 'C01',
      question: 'What do the product figures verify?',
      finding: 'One fictional workspace renders correctly across the captured views.',
      classification: 'Local UI · Fixture-backed',
      scope: [
        { text: 'Northwind stays in Applied with a September 26 check-back across Home, Applications and Detail. Activity shows the history. Analytics qualifies the small sample.' },
        { text: 'On December 16, 2026, the unmodified frontend at 8c7ba458 rendered five desktop views and a separate mobile Home using fictional API responses and a September 29 UTC clock.' },
      ],
      limit: 'The six captures show frontend rendering. A separate hosted check exercised the production workflow.',
      sources: [
        ['Home capture', '#fig-home'],
        ['Applications and Detail', '#fig-workspace'],
        ['Activity and Analytics', '#fig-breadth'],
        ['Hosted check', '#hosted-check'],
      ],
    },
    {
      id: 'evidence-problem',
      claim: 'C01',
      question: 'What changed in the original Home investigation?',
      finding: 'The Home redesign separated recorded commitments from review suggestions.',
      classification: 'Historical',
      scope: [
        { text: 'Four surfaces competed for attention. Briefing risked hiding peers, Triage resembled another inbox, and the Editorial layout risked implying a winner. The chosen design highlights a commitment only when the evidence supports it. Otherwise, actions remain peers.' },
      ],
      limit: 'The September investigation combined source inspection with a fictional Demo. A constructed inconsistent response was a diagnostic probe. It establishes no usability gain.',
      sources: [
        ['Original audit', source('docs/home-stage-1-cognition-information-audit.md', 'home')],
        ['Information architecture', source('docs/home-stage-2-cognitive-information-architecture.md', 'home')],
        ['Design alternatives', '#decision-model'],
        ['First implementation', record('commit/4b9963035dc91d747b3aea5c08483848b4014c48')],
        ['Home refinement', record('commit/1ad1ccc704c080692ac92c7e1624fcaaf2d47bae')],
      ],
    },
  ],
  engineering: [
    {
      id: 'evidence-system',
      claim: 'C02',
      question: 'Where do the application services run?',
      finding: 'The validated client, backend rules and hosted topology have separate roles.',
      classification: 'Source',
      scope: [
        { text: 'React checks API responses with Zod before displaying server-derived actions. The client can reject an unexpected shape. FastAPI still has to validate the request and establish the caller’s identity.' },
        { id: 'evidence-deployment', text: 'Amplify serves the frontend. API Gateway routes calls to the packaged FastAPI application on Lambda. Staging and production use separate resources, including their own Cognito pools and DynamoDB tables.' },
      ],
      limit: 'Resource separation does not establish separate AWS accounts. Infrastructure assertions and a hosted observation answer different questions.',
      sources: [
        ['Architecture', source('ARCHITECTURE.md')],
        ['API client', source('frontend/src/api/client.ts')],
        ['Stack definition', source('infra/lib/hireflux-stack.ts')],
        ['Stack assertions', source('infra/test/stack.test.ts')],
        ['Release record', '#evidence-verification'],
      ],
    },
    {
      id: 'evidence-correctness',
      claim: 'C03',
      question: 'Why keep a canonical record and projections?',
      finding: 'Conditional writes protect the canonical record. Index reads can lag.',
      classification: 'Source · Tests',
      scope: [
        { text: 'Owner-qualified keys let the application read a record directly and query projections for specific views. Sparse indexes support recent, status and scheduled-work queries. An edit checks the canonical version and commits the related projection and activity changes required by that operation.' },
      ],
      limit: 'The item set varies by operation. Index freshness cannot authorize a write. Even with owner- and filter-scoped cursors, multiple pages are not a snapshot.',
      sources: [
        ['Access patterns', source('docs/dynamodb-access-patterns.md')],
        ['Single-table decision', source('docs/adr/0001-single-table-dynamodb.md')],
        ['DynamoDB adapter', source('backend/src/hireflux_backend/infrastructure/dynamodb/repositories.py')],
        ['Atomicity tests', source('backend/tests/integration/test_workspace_safety.py')],
      ],
    },
    {
      id: 'proof-state',
      claim: 'C04',
      question: 'What protects the newer write?',
      finding: 'Tab B’s stale write fails. Version 2 survives.',
      classification: 'Source · Tests',
      scope: [
        { text: 'A PATCH with expected_version 1 receives HTTP 409 when the service reads version 2. If another save lands after that check, the database condition still protects the newer version.' },
        { text: 'With a current version, repeating the same valid status is a no-op. Archiving retains the previous status. Restore can only return to that status.' },
      ],
      limit: 'The tab values illustrate the contract. The API test checks the conflict response. The database condition protects the saved record.',
      sources: [
        ['Concurrency decision', source('docs/adr/0003-archive-and-optimistic-concurrency.md')],
        ['Conflict test', source('backend/tests/integration/test_api_flow.py#L393-L407')],
        ['Lifecycle policy', source('backend/src/hireflux_backend/domain/status_policy.py')],
        ['Policy tests', source('backend/tests/unit/test_status_policy.py')],
        ['Write conditions', '#evidence-correctness'],
      ],
    },
    {
      id: 'layer-detail',
      claim: 'C02',
      question: 'What owns each part of the request?',
      finding: 'Routes translate. Services own rules. Repositories isolate storage.',
      classification: 'Source',
      scope: [
        { text: 'The form builds a request from user input. FastAPI parses its fields, resolves identity and passes validated values to a service. The service applies domain policy. The storage adapter enforces the write conditions.' },
      ],
      limit: 'Form checks help the user correct input. The server independently authorizes access.',
      sources: [
        ['Form schema', source('frontend/src/features/applications/formSchema.ts')],
        ['Request contracts', source('backend/src/hireflux_backend/api/schemas.py')],
        ['Application routes', source('backend/src/hireflux_backend/api/routes/applications.py')],
        ['Service rules', source('backend/src/hireflux_backend/application/services.py')],
      ],
    },
  ],
  identity: [
    {
      id: 'evidence-identity',
      claim: 'C05',
      question: 'What happens to the old session response?',
      finding: 'Old-session results are discarded. Ownership is enforced on the server.',
      classification: 'Source · Tests',
      scope: [
        { text: 'FastAPI verifies a signed Demo credential or a Cognito access token. It derives the owner from the verified identity. Foreign and missing records both return 404.' },
        { text: 'PKCE binds the login exchange to the initiating client. When the workspace changes, the browser cancels queries, clears identity-specific state and discards callbacks from an earlier session generation.' },
      ],
      limit: 'Browser isolation limits stale rendering. Server-side ownership checks remain necessary for every request.',
      sources: [
        ['Credential routing', source('backend/src/hireflux_backend/api/dependencies.py')],
        ['Demo verifier', source('backend/src/hireflux_backend/auth/demo.py')],
        ['Cognito verifier', source('backend/src/hireflux_backend/auth/cognito.py')],
        ['Owner tests', source('backend/tests/integration/test_api_flow.py')],
        ['Session decision', source('docs/adr/0006-frontend-workspace-session-boundary.md')],
        ['Session tests', source('frontend/src/auth/WorkspaceSession.test.tsx')],
        ['Early workspace switches', source('frontend/src/pages/DemoSessionFlow.test.tsx', 'home')],
      ],
    },
    {
      id: 'proof-recovery',
      claim: 'C06',
      question: 'When can a Demo retry return the same workspace?',
      finding: 'A matching key can return the same READY, unexpired Demo.',
      classification: 'Source · Tests',
      scope: [
        { text: 'The initial design allowed an optional key. The deployed API requires one. It reserves a workspace in PROVISIONING with a hashed key before seeding. If a successful reply is lost, a qualifying retry can recover the READY identity and original expiry without spending another reservation.' },
        { text: 'An injected seed failure returns 503 without granting access. Cleanup is best effort and requires a committed FAILED state. Pending and failed reservations can return 409.' },
      ],
      limit: 'An expired workspace cannot be revived by this retry. Signed access ends independently of eventual storage cleanup.',
      sources: [
        ['Original isolation decision', source('docs/adr/0004-isolated-recruiter-demo-sessions.md', 'home')],
        ['Early failure tests', source('backend/tests/integration/test_demo_sessions.py', 'home')],
        ['Provisioning service', source('backend/src/hireflux_backend/application/demo_sessions.py')],
        ['Reservation storage', source('backend/src/hireflux_backend/infrastructure/dynamodb/demo_workspace_repository.py')],
        ['Failure tests', source('backend/tests/integration/test_demo_sessions.py')],
        ['Reservation accounting', ops.admissionTests],
        ['Admission retries', source('backend/tests/integration/test_demo_admission_api.py')],
      ],
    },
    {
      id: 'evidence-account',
      claim: 'C07',
      question: 'What does the Personal Account lifecycle protect?',
      finding: 'Registration, export and erasure have distinct controls.',
      classification: 'Source · Tests · Dated hosted behavior',
      scope: [
        { id: 'evidence-registration-ops', text: 'The December 15 check verified production signup and email confirmation. Staging registration was closed. The callback creates a persistent workspace for the verified subject. Registration controls meter attempts and reserve email capacity. Uncertain accounting stops the affected operation.' },
        { text: 'An authenticated owner can export an application CSV. Bounded JSON export and account deletion require recent authentication. Erasure checks the manifest, blocks conflicting writes, verifies live removal and finalizes Cognito. An uncertain provider result leaves reconciliation state.' },
      ],
      limit: 'The signup check establishes neither ongoing availability nor hosted erasure. JSON is a bounded copy. Backups, logs and downloaded copies have independent lifetimes.',
      sources: [
        ['Registration policy', source('docs/personal-account-registration.md', 'acceptance')],
        ['Signup record', ops.projectCaseStudy],
        ['Workspace bootstrap', source('frontend/src/auth/cognitoSessionAdapter.ts#L110-L127')],
        ['Privacy boundaries', source('docs/security-and-privacy.md', 'acceptance')],
        ['Export contract', source('docs/data-export.md')],
        ['Erasure decision', source('docs/adr/0007-durable-workspace-manifest-and-erasure.md')],
        ['Account lifecycle', source('backend/src/hireflux_backend/application/account_lifecycle.py')],
        ['Lifecycle tests', source('backend/tests/integration/test_account_lifecycle.py')],
      ],
    },
  ],
  production: [
    {
      id: 'evidence-verification',
      claim: 'C08',
      question: 'What was qualified, published, and verified?',
      finding: 'December 14 records qualification, publication, and a hosted browser check.',
      classification: 'Executed CI · Deployed · Hosted behavior',
      scope: [
        { id: 'evidence-release', text: 'Protected PR #7 changed the Demo entry notice. Five jobs passed on the merged revision e902895, covering the frontend, Python 3.13 and 3.14, the Lambda package and infrastructure.' },
        { text: 'The workflow builds the locked Linux package twice, probes it in a Lambda-compatible runtime and checks the infrastructure definitions. Amplify published production job 5 and staging job 23. A production browser issued one workspace and retained it through refresh.' },
      ],
      limit: 'CI, publication and the hosted check are separate records. One successful workflow does not establish ongoing availability.',
      sources: [
        ['PR #7', ops.releaseReview],
        ['Release revision', ops.release],
        ['Quality workflow', ops.workflow],
        ['Release CI', ops.releaseCI],
        ['Publication and browser record', ops.operations],
      ],
    },
    {
      id: 'evidence-incident',
      claim: 'C09',
      question: 'Which production permission failed?',
      finding: 'The repair grants the lease-counter update within the transaction.',
      classification: 'Source · Executed CI · Later hosted behavior',
      scope: [
        { text: 'A denied lease update stopped the entire reservation. Fix 41feab0 grants dynamodb:UpdateItem on the environment table only with a present leading key in DEMO_ADMISSION#LEASE#* and dynamodb:EnclosingOperation set to TransactWriteItems. The operator control item stays outside that grant.' },
        { text: 'PR #5 merged as 1189bee. CI ran on that merge. The December 14 browser check separately demonstrated later issuance.' },
      ],
      limit: 'These records do not establish the first repair deployment time, incident duration or number of affected users.',
      sources: [
        ['Incident record', ops.projectCaseStudy],
        ['Scoped policy', ops.policy],
        ['Policy assertion', ops.policyTests],
        ['Repair review', ops.repair],
        ['Repair CI', ops.repairCI],
        ['Later hosted check', '#hosted-check'],
      ],
    },
    {
      id: 'proof-readiness',
      claim: 'C08',
      question: 'What did earlier readiness work establish?',
      finding: 'Earlier readiness records the prerequisites considered before launch.',
      classification: 'Historical',
      scope: [
        { text: 'October 7 run 74 passed five jobs at 0ef61b7. The earlier run 71 documents 422 backend tests, 364 frontend tests, 119 infrastructure tests and four artifact checks. A bundled CDK advisory remained. The workflow ran neither the Home browser suites nor a deployment.' },
        { text: 'The original landing page recalculated connections as the layout changed and adapted to reduced motion. Its geometry and the browser suites are source evidence, separate from CI execution.' },
        { text: 'On October 8, a shared-account review covered 14 service families and 19 resource schemas. Of 37 simulated permission cases, 36 matched expectations. SNS cleanup was denied. Concurrency headroom and account review still blocked deployment then.' },
      ],
      limit: 'The read-only assessment did not create resources or establish permission to deploy. The December release has its own evidence.',
      sources: [
        ['October workflow', source('.github/workflows/quality.yml', 'october')],
        ['October preflight', source('docs/production-account-readiness.md', 'october')],
        ['Run 71 results', source('docs/production-account-readiness.md#L4830-L4851')],
        ['October 8 review', source('docs/production-account-readiness.md#49-phase-4b-shared-account-remediation-design-and-plan-discrepancy')],
        ['Schema inventory', source('docs/devlog.md#L2145-L2151')],
        ['Home browser suite', source('frontend/e2e/home-redesign.spec.ts', 'home')],
        ['Visual suite', source('frontend/e2e/visual-regression.spec.ts', 'home')],
        ['Landing geometry', source('frontend/src/features/landing/useConnectedStoryArchitecture.ts', 'home')],
      ],
    },
  ],
  operations: [
    {
      id: 'evidence-admission',
      claim: 'C10',
      question: 'Why are the admission lease and session separate?',
      finding: 'Admission capacity and a signed session have separate lifetimes.',
      classification: 'Source · Dated policy',
      scope: [
        { text: 'The December 15 production policy allowed 15 new reservations per lease of up to seven days, five per UTC day and one per minute. A transaction checks the lease and updates shared counters together. Staging Demo issuance was disabled.' },
      ],
      limit: 'Closure, expiry or exhaustion can stop issuance. They do not revoke an existing signed 24-hour session. A qualifying replay consumes no new slot.',
      sources: [
        ['Admission contract', ops.admission],
        ['Reservation tests', ops.admissionTests],
        ['Dated policy', ops.operations],
      ],
    },
    {
      id: 'evidence-renewal',
      claim: 'C11',
      question: 'What does armed renewal establish?',
      finding: 'Renewal was armed. The accepted record leaves unattended success pending.',
      classification: 'Source · Tests · Deployed · Pending',
      scope: [
        { text: 'Every 15 minutes a separate Lambda evaluates owner enrollment, policy version, the lease, counters, API liveness, alarms and notification readiness. It checks for a billing estimate updated within 36 hours. The $5 attributed-spend trigger also considers a forecast when available.' },
        { text: 'The ordinary window opens at most 30 minutes early, with two hours for recovery. Missing required signals block replacement. A conditional write checks the lease and owner record together so a stale invocation cannot override an owner stop.' },
      ],
      limit: 'The December 15 record confirms deployment and enrollment. The expected December 17 slot does not establish a successful unattended renewal.',
      sources: [
        ['Renewal contract', ops.renewal],
        ['Eligibility checks', source('infra/automation/demo_renewal.py')],
        ['Renewal tests', ops.renewalTests],
        ['Accepted state', ops.operations],
      ],
    },
    {
      id: 'evidence-monitoring',
      claim: 'C12',
      question: 'Was the alert path actually exercised?',
      finding: 'The production alarm email was received in a documented test.',
      classification: 'Operating observation',
      scope: [
        { text: 'CloudWatch alarms cover API server errors, Lambda errors and throttles, and DynamoDB errors and throttling. The operating record distinguishes a confirmed SNS email receipt from a later subscription check.' },
      ],
      limit: 'A configured destination and one successful delivery cannot guarantee future delivery or uptime.',
      sources: [
        ['Alarm definitions', source('infra/lib/operations/operational-guardrails.ts')],
        ['Notification record', ops.operations],
      ],
    },
    {
      id: 'evidence-restore',
      claim: 'C13',
      question: 'What did the restore exercise prove?',
      finding: 'Four fictional records were restored to a separate target and verified.',
      classification: 'Executed isolated exercise',
      scope: [
        { text: 'An isolated source table was backed up and restored to a new DynamoDB table. The exercise checked the records and configuration, simulated denied access for live roles and cleaned up the exercise resources. Production functions kept their original table binding.' },
      ],
      limit: 'A real cutover would need deletion reconciliation. The exercise measured neither recovery time nor recovery point and did not test failover or Cognito recovery.',
      sources: [
        ['Recovery record', ops.restore],
      ],
    },
    {
      id: 'evidence-cost',
      claim: 'C14',
      question: 'Which amounts are budgets and estimates?',
      finding: '$30 and $10 are budgets. $0.45 is an incremental fixed estimate.',
      classification: 'Dated policy · Scoped estimate',
      scope: [
        { text: 'The December 15 monthly budgets covered production ($30) and staging ($10). The roughly $0.45 per month estimate covered only additional fixed costs for renewal and registration safeguards. The $5 renewal hold is a separate internal decision.' },
      ],
      limit: 'Budgets can lag charges and do not cap them. The estimate excludes existing infrastructure and usage charges. No actual bill is shown.',
      sources: [
        ['Cost scope', ops.operations],
        ['Renewal safeguard', '#evidence-renewal'],
      ],
    },
    {
      id: 'evidence-completion',
      claim: 'C15',
      question: 'What completed the original project?',
      finding: 'The original scope was accepted. HireFlux entered stable maintenance.',
      classification: 'Accepted milestone · Executed CI',
      scope: [
        { text: 'The December 15 acceptance at e05b320 closed the original application, cloud integration and launch scope. PR #14 documented the handoff to ERA IV, stable maintenance. Ongoing work includes reviewing renewals, alarms, access and costs.' },
      ],
      limit: 'Closure CI qualified the documentation revision. It establishes no new deployment, sustained load, adoption or security certification.',
      sources: [
        ['Acceptance review', ops.acceptance],
        ['Closure CI', record('actions/runs/49667903915')],
        ['Maintenance scope', ops.roadmap],
        ['Operating record', ops.operations],
      ],
    },
  ],
} as const satisfies Record<Chapter, readonly NotebookEntry[]>
