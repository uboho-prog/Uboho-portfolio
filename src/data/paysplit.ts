export interface WorkflowStep {
  id: string
  title: string
  description: string
}

export interface CapabilityCard {
  title: string
  points: string[]
}

export interface ScopeItem {
  label: string
  reason: string
}

export type PriorityLabel =
  | 'Must Have'
  | 'Should Have'
  | 'Could Have'
  | "Won't Have Now"

export interface PriorityRow {
  feature: string
  priority: PriorityLabel
  reason: string
  phase: 'MVP' | 'Later phase' | 'Excluded from MVP'
}

export interface DecisionCard {
  title: string
  consideration: string
  decision: string
  reason: string
  impact: string
}

export interface KpiCard {
  name: string
  measures: string
  why: string
}

export interface RiskRow {
  risk: string
  mitigation: string
}

export interface DeliverableCard {
  title: string
  description: string
  href?: string
}

export interface LearningCard {
  title: string
  principle: string
}

export const PAYSPLIT_REPO_URL =
  'https://github.com/Uboho-prog/PaySplit-Product-Management-Project'

export const PAYSPLIT_NORTH_STAR =
  'Percentage of eligible salary cycles resulting in fully completed, confirmed allocation plans.'

export const PAYSPLIT_OVERVIEW = [
  'PaySplit is a proposed fintech product that helps salaried individuals distribute their income intentionally and consistently across financial responsibilities, expenses, savings goals and personal spending.',
  'Users define allocation rules using fixed amounts, percentages or both. When an eligible salary payment is detected and confirmed, PaySplit evaluates the approved allocation plan and coordinates the distribution.',
  'The product is designed around predictable income allocation, user control, transaction reliability and visibility into how income is distributed.',
  'PaySplit is a proposed product and a product management case study, not a launched or operational application.',
]

export const PAYSPLIT_PROBLEM = [
  'Salaried individuals receive income into one account and must manually distribute it. That makes it hard to allocate money consistently, prioritise savings before spending, manage recurring commitments, keep a predictable financial routine and track whether intended allocations were actually completed.',
  'PaySplit proposes configurable allocation rules and salary-triggered distribution to address that product problem. This case study does not claim the problem was validated through customer interviews, surveys or market research.',
]

export const PAYSPLIT_PROPOSED_SOLUTION = [
  'PaySplit lets users define how their income should be distributed before payday, then coordinates that distribution when an eligible salary payment is detected and confirmed. Users can express rules as fixed amounts, percentages or a combination of both, assign categories and verified beneficiaries, and leave the remaining amount as a personal balance.',
  'Percentage allocations are calculated from the verified total salary for the pay cycle, not from the expected salary. The system validates the plan and blocks approval of allocations that exceed available income.',
  'Automated distribution only proceeds when detection is sufficiently reliable, the salary amount is confirmed, the allocation plan is valid, and the bank connection and verification conditions are satisfied. Transaction records are kept and results are reconciled, with duplicate transaction prevention and safeguards against repeated transfers.',
  'An expected payday is used for reminders and detection context only. It is not salary detection and never triggers a distribution by itself.',
]

export const PAYSPLIT_TARGET_USERS = [
  'PaySplit is intended for salaried individuals. The initial product is not restricted to a particular age group or salary bracket and does not rely on detailed personas.',
  'Intended users may receive income monthly, weekly or biweekly, support family members financially, manage recurring commitments, want to save consistently and want visibility into how their income is distributed.',
  'The product is designed to help them define their financial priorities in advance and review how those priorities are carried out, while keeping approval with the user when income changes or a plan cannot be fulfilled as planned.',
]

export const PAYSPLIT_WORKFLOW: WorkflowStep[] = [
  {
    id: 'income-setup',
    title: 'Income setup',
    description: 'Set expected income, frequency and payday pattern.',
  },
  {
    id: 'bank-verification',
    title: 'Bank connection and verification',
    description: 'Connect an eligible bank account and complete verification.',
  },
  {
    id: 'salary-detection',
    title: 'Salary detection',
    description: 'Identify an eligible salary deposit where supported.',
  },
  {
    id: 'salary-confirmation',
    title: 'Salary confirmation',
    description: 'Confirm the salary, or fall back to manual confirmation.',
  },
  {
    id: 'allocation-validation',
    title: 'Allocation validation',
    description: 'Validate the approved plan against verified income.',
  },
  {
    id: 'approved-distribution',
    title: 'User-approved distribution',
    description: 'Execute the plan after salary confirmation and approval.',
  },
  {
    id: 'reconciliation',
    title: 'Reconciliation and tracking',
    description: 'Record outcomes, reconcile and prevent duplicates.',
  },
]

export const PAYSPLIT_CAPABILITIES: CapabilityCard[] = [
  {
    title: 'Onboarding and verification',
    points: [
      'Registration with email and phone verification.',
      'KYC through an approved verification partner.',
      'Bank account connection and income configuration.',
    ],
  },
  {
    title: 'Income configuration',
    points: [
      'Monthly, weekly, biweekly, custom pay dates or payment patterns.',
      'An expected payday is not salary detection and never triggers a distribution by itself.',
      'Expected income and payday are used for reminders and detection context.',
    ],
  },
  {
    title: 'Allocation rules',
    points: [
      'Fixed amounts, percentages or a combination of both.',
      'Multiple categories and beneficiaries, custom categories and a remaining personal balance.',
      'Percentages are calculated from the verified total salary, and the system blocks approval of allocations that exceed available income.',
    ],
  },
  {
    title: 'Beneficiary verification',
    points: [
      'Account-name lookup through an approved partner before funds are distributed.',
      'The user confirms the displayed name matches the intended recipient.',
      'Allocations to unverified beneficiaries are blocked, and account changes require fresh verification.',
    ],
  },
  {
    title: 'Salary detection',
    points: [
      'Automatic detection where supported, with manual confirmation as a fallback.',
      'Salary is distinguished from other deposits using expected amount, sender information, pattern and payday context.',
      'Eligibility is confirmed before distribution.',
    ],
  },
  {
    title: 'Automated distribution',
    points: [
      'Runs only when detection is sufficiently reliable, the salary amount is confirmed, the allocation plan is valid, and bank connection and verification conditions are satisfied.',
      'Transaction records are kept and results are reconciled.',
      'Duplicate transaction prevention and safeguards against repeated transfers.',
    ],
  },
  {
    title: 'Insufficient income',
    points: [
      'Pause the distribution and notify the user of the amount received and the shortfall.',
      'Show the existing rules and let the user adjust the plan.',
      'Require approval before proceeding. Partial transfers are not the default response.',
    ],
  },
  {
    title: 'Income changes',
    points: [
      'Notify the user and recalculate percentage allocations.',
      'Preserve fixed amounts and require review and approval of the revised plan.',
      'Pause distribution if the revised plan exceeds available income.',
    ],
  },
  {
    title: 'Savings and tracking',
    points: [
      'Flexible and committed savings goals and contributions.',
      'Allocation dashboard, transaction history and distribution notifications.',
      'Planned versus actual allocation reporting.',
    ],
  },
]

export const PAYSPLIT_MVP_INCLUDED = [
  'Registration, authentication and KYC',
  'Bank account connection and verification',
  'Income amount and frequency setup',
  'Fixed and percentage-based allocation rules',
  'Beneficiary verification',
  'Salary detection and manual confirmation fallback',
  'Approved income distribution and transaction reconciliation',
  'Savings allocation, contributions and withdrawals',
  'Dashboard and transaction history',
  'Notifications and payday reminders',
  'Monthly reports and planned versus actual reporting',
]

export const PAYSPLIT_MVP_DEFERRED: ScopeItem[] = [
  {
    label: 'AI-powered financial recommendations',
    reason:
      'Excluded from the initial MVP. Recommendations can be evaluated after the core distribution workflow is reliable and there is enough product data and evidence of user need.',
  },
  {
    label: 'Advanced budgeting, manual expense tracking and external spending analysis',
    reason:
      'PaySplit reports on the activity it can observe and verify rather than claiming to track all of a user’s spending.',
  },
  {
    label: 'Investment products',
    reason:
      'Outside the income allocation problem and adds scope beyond the initial proposition.',
  },
  {
    label: 'Group savings',
    reason:
      'Adds shared-account complexity beyond the individual allocation flow.',
  },
  {
    label: 'Broad bill-payment integrations',
    reason:
      'Keeps the initial scope focused on income distribution rather than broad bill payment.',
  },
  {
    label: 'Direct report sharing',
    reason:
      'Excluded from the MVP. Report download covers the core reporting need without adding a sharing surface.',
  },
  {
    label: 'Advanced savings analytics and multi-month comparisons',
    reason:
      'Classified as post-MVP improvements because they support insight but are not required to validate the initial proposition.',
  },
  {
    label: 'Multiple allocation templates and advanced spending predictions',
    reason:
      'Future opportunities that may add value after the core experience is validated.',
  },
]

export const PAYSPLIT_PRIORITY_ROWS: PriorityRow[] = [
  {
    feature: 'Registration, authentication and KYC',
    priority: 'Must Have',
    reason:
      'Identity and account controls are required before financial distribution can be activated.',
    phase: 'MVP',
  },
  {
    feature: 'Bank connection and account verification',
    priority: 'Must Have',
    reason:
      'PaySplit cannot detect salary or distribute funds without an eligible connected account.',
    phase: 'MVP',
  },
  {
    feature: 'Income and salary pattern setup',
    priority: 'Must Have',
    reason:
      'Allocation rules and salary detection need an expected income amount and payment pattern.',
    phase: 'MVP',
  },
  {
    feature: 'Fixed and percentage-based allocation rules',
    priority: 'Must Have',
    reason: 'Personalised allocation rules are the core of the product proposition.',
    phase: 'MVP',
  },
  {
    feature: 'Allocation validation and custom categories',
    priority: 'Must Have',
    reason:
      'Plans that exceed available income must be blocked before approval, and categories organise where money goes.',
    phase: 'MVP',
  },
  {
    feature: 'Beneficiary management and account verification',
    priority: 'Must Have',
    reason: 'Funds must only move to verified beneficiaries confirmed by the user.',
    phase: 'MVP',
  },
  {
    feature: 'Salary detection with manual confirmation fallback',
    priority: 'Must Have',
    reason:
      'Distribution depends on reliably identifying salary, with a manual route where detection is uncertain.',
    phase: 'MVP',
  },
  {
    feature: 'Automated distribution and transaction reconciliation',
    priority: 'Must Have',
    reason:
      'Automated execution is the primary value, and reconciliation keeps transaction outcomes reliable.',
    phase: 'MVP',
  },
  {
    feature: 'Shortfall handling and failed transaction recovery',
    priority: 'Must Have',
    reason:
      'Income below plan or failed transfers need controlled handling before any partial money moves.',
    phase: 'MVP',
  },
  {
    feature: 'Savings contributions, goals and withdrawals',
    priority: 'Must Have',
    reason: 'Savings allocation is part of the core income distribution promise.',
    phase: 'MVP',
  },
  {
    feature: 'Dashboard and transaction history',
    priority: 'Must Have',
    reason: 'Users need visibility into what happened to their income and each allocation.',
    phase: 'MVP',
  },
  {
    feature: 'Notifications and payday reminders',
    priority: 'Must Have',
    reason:
      'Users must be informed before payday and alerted when confirmation or approval is required.',
    phase: 'MVP',
  },
  {
    feature: 'Monthly reports and planned versus actual reporting',
    priority: 'Must Have',
    reason:
      'Planned versus actual reporting shows whether approved allocations were completed.',
    phase: 'MVP',
  },
  {
    feature: 'Advanced savings analytics',
    priority: 'Should Have',
    reason: 'Improves financial insight but is not essential to validating the core proposition.',
    phase: 'Later phase',
  },
  {
    feature: 'Detailed multi-month financial comparisons',
    priority: 'Should Have',
    reason: 'Useful context after core distribution works, not required for initial validation.',
    phase: 'Later phase',
  },
  {
    feature: 'Additional savings reminders',
    priority: 'Should Have',
    reason: 'Supports engagement beyond the core distribution notifications.',
    phase: 'Later phase',
  },
  {
    feature: 'Multiple allocation templates',
    priority: 'Could Have',
    reason: 'May add value after the core experience is validated.',
    phase: 'Later phase',
  },
  {
    feature: 'AI-powered financial recommendations',
    priority: 'Could Have',
    reason:
      'Can be evaluated after reliable product data and validated user needs, with explainable and permission-based behaviour.',
    phase: 'Later phase',
  },
  {
    feature: 'Advanced spending predictions',
    priority: 'Could Have',
    reason: 'Depends on data and evidence beyond the initial scope.',
    phase: 'Later phase',
  },
  {
    feature: 'Investment products',
    priority: "Won't Have Now",
    reason: 'Outside the income distribution problem and adds scope beyond the focused MVP.',
    phase: 'Excluded from MVP',
  },
  {
    feature: 'Group savings',
    priority: "Won't Have Now",
    reason: 'Adds shared-account complexity that does not serve the core individual flow.',
    phase: 'Excluded from MVP',
  },
  {
    feature: 'Broad bill-payment integrations',
    priority: "Won't Have Now",
    reason: 'Keeps the initial scope focused on income distribution rather than broad bill payment.',
    phase: 'Excluded from MVP',
  },
  {
    feature: 'Manual expense tracking and external spending analysis',
    priority: "Won't Have Now",
    reason: 'PaySplit reports only on activity it can reliably observe and verify.',
    phase: 'Excluded from MVP',
  },
  {
    feature: 'Direct sharing of financial reports',
    priority: "Won't Have Now",
    reason: 'Excluded from the MVP because PDF report download covers the reporting need.',
    phase: 'Excluded from MVP',
  },
]

export const PAYSPLIT_DECISIONS: DecisionCard[] = [
  {
    title: 'Flexible allocation rules',
    consideration:
      'Users have different financial commitments, and some are easier to express as a fixed amount while others should scale with income.',
    decision:
      'Support fixed amounts and percentages, including combinations of both, with multiple categories, beneficiaries and a remaining personal balance.',
    reason:
      'Different commitments need different rule types. Percentages scale with salary while fixed amounts keep an approved value.',
    impact:
      'Users can model their own priorities instead of forcing every commitment into one rule type.',
  },
  {
    title: 'Verified income',
    consideration:
      'Percentage allocations could be calculated from expected salary, which may differ from the amount that actually arrives.',
    decision:
      'Calculate percentage allocations from the verified total salary for the pay cycle, not the expected salary.',
    reason:
      'Distribution must be based on money actually received. Expected income is only a planning input.',
    impact:
      'Calculated amounts and the remaining balance reflect confirmed income before the user approves the plan.',
  },
  {
    title: 'Salary detection versus payday',
    consideration:
      'An expected payday is easy to configure but is not evidence that income arrived.',
    decision:
      'Require actual salary detection and confirmation. An expected payday never triggers a distribution.',
    reason:
      'Distributing on a calendar date could move money when no salary has arrived or when the deposit is something else.',
    impact:
      'Transfers only start from an eligible, detected and confirmed salary cycle.',
  },
  {
    title: 'Manual confirmation fallback',
    consideration:
      'Automatic detection may not work reliably in every supported banking environment.',
    decision:
      'Use automatic detection where supported and ask the user to confirm when detection is uncertain.',
    reason:
      'Partner capabilities vary, and uncertain detection should not drive automatic movement of money.',
    impact:
      'Users can still complete the workflow manually, while automation is used only when detection is sufficiently reliable.',
  },
  {
    title: 'Insufficient income',
    consideration: 'The salary received may be lower than the planned total.',
    decision:
      'Pause distribution, notify the user of the amount received and the shortfall, show the existing rules, allow adjustment and require approval before proceeding.',
    reason:
      'The product should not silently reduce allocations, choose priorities on the user’s behalf or execute partial transfers by default.',
    impact:
      'The user keeps control over which commitments change and approves the revised plan.',
  },
  {
    title: 'Income changes',
    consideration: 'A salary amount change can make the current allocation plan invalid.',
    decision:
      'Notify the user, recalculate percentage allocations, preserve fixed amounts, require review and approval of the revised plan, and pause distribution if the revised plan exceeds available income.',
    reason:
      'Percentage rules should reflect the new verified income while fixed commitments stay as approved until the user decides otherwise.',
    impact:
      'No fixed allocation is silently altered and no unapproved revised plan is executed.',
  },
  {
    title: 'Limited MVP scope',
    consideration:
      'AI advice, investments, advanced budgeting and broad bill payment would expand the product beyond its central problem.',
    decision:
      'Prioritise reliable income allocation and trust controls over those features in the initial MVP.',
    reason:
      'The core proposition is executing an approved allocation plan reliably. Additional features add complexity before the core is proven.',
    impact:
      'Scope stays focused on verification, allocation rules, distribution reliability and visibility.',
  },
]

export const PAYSPLIT_KPIS: KpiCard[] = [
  {
    name: 'Salary detection accuracy',
    measures: 'How reliably eligible salary deposits are identified and verified.',
    why: 'Distribution depends on correctly recognising salary and distinguishing it from other deposits.',
  },
  {
    name: 'Allocation plan activation rate',
    measures:
      'The share of users who complete and approve an allocation plan after starting setup.',
    why: 'A plan must be completed and approved before automated distribution can happen.',
  },
  {
    name: 'Successful distribution rate',
    measures:
      'The share of eligible salary cycles where the approved allocation plan completes successfully.',
    why: 'It shows whether the core workflow executes as intended.',
  },
  {
    name: 'Failed distribution rate',
    measures: 'Confirmed failed allocation attempts as a share of initiated attempts.',
    why: 'Failures indicate payment or operational issues that need attention.',
  },
  {
    name: 'Duplicate transaction rate',
    measures: 'Duplicate transfers as a share of attempted transactions.',
    why: 'Duplicate prevention protects users’ money and trust in the product.',
  },
  {
    name: 'Confirmed savings consistency',
    measures:
      'Whether users make confirmed savings contributions across consecutive eligible pay cycles.',
    why: 'It tracks the consistency the product is designed to support.',
  },
  {
    name: 'Retention across consecutive salary cycles',
    measures: 'Whether users continue using PaySplit across consecutive salary cycles.',
    why: 'Repeat use shows whether the product remains valuable beyond the first cycle.',
  },
]

export const PAYSPLIT_RISKS: RiskRow[] = [
  {
    risk: 'Incorrect salary detection',
    mitigation:
      'First-cycle confirmation, salary pattern checks, manual confirmation when uncertain and eligibility checks before distribution.',
  },
  {
    risk: 'Duplicate transactions',
    mitigation:
      'Unique transaction references, idempotency controls, reconciliation and safeguards against repeated transfers.',
  },
  {
    risk: 'Insufficient salary',
    mitigation:
      'Pause distribution, notify the user of the amount received and the shortfall, show existing rules and require approval of a revised plan.',
  },
  {
    risk: 'Invalid allocation rules',
    mitigation:
      'Validate the plan, block approval where allocations exceed available income and prevent activation of invalid plans.',
  },
  {
    risk: 'Bank connectivity limitations',
    mitigation:
      'Limited supported institutions, clear eligibility information, connection status and a manual confirmation fallback.',
  },
  {
    risk: 'Beneficiary verification',
    mitigation:
      'Account-name lookup, user confirmation before approval, fresh verification when details change and blocks on unverified beneficiaries.',
  },
  {
    risk: 'Unauthorised or unintended transfers',
    mitigation:
      'User approval of the plan, verified beneficiaries, verified income and distribution only when the required conditions are satisfied.',
  },
  {
    risk: 'User consent and approval',
    mitigation:
      'Explicit approval for plans, revised plans, shortfall adjustments and income changes.',
  },
  {
    risk: 'Transaction reconciliation',
    mitigation:
      'Record confirmed outcomes, reconcile against payment partner records and never assume a timed-out transaction failed.',
  },
]

export const PAYSPLIT_ROLE_CONTRIBUTIONS = [
  'Product requirements definition',
  'MVP scope and feature prioritisation',
  'Allocation logic and business rules',
  'Product decision-making',
  'User control and approval requirements',
  'Product risk identification',
  'North Star Metric and KPI definition',
  'Product documentation and communication',
]

export const PAYSPLIT_DELIVERABLES: DeliverableCard[] = [
  {
    title: 'Product Requirements Document (PRD)',
    description:
      'Defines the product problem, target users, requirements, user stories, acceptance criteria, MVP scope, roadmap, metrics and risks.',
    href: `${PAYSPLIT_REPO_URL}/blob/main/Deliverables/01-Product-Requirements-Document.md`,
  },
  {
    title: 'Executive Summary',
    description:
      'Presents the problem, product bet, MVP, success measures and key decisions for stakeholders.',
    href: `${PAYSPLIT_REPO_URL}/blob/main/Deliverables/02-Executive-Summary.md`,
  },
  {
    title: 'Prioritization Matrix',
    description:
      'Documents the weighted scoring framework, MoSCoW prioritisation, rationale and recommended delivery sequence.',
    href: `${PAYSPLIT_REPO_URL}/blob/main/Deliverables/03-Prioritization-Matrix.md`,
  },
  {
    title: 'Product Walkthrough Script',
    description:
      'A short presentation script explaining the product thinking, key decisions, MVP prioritisation and success measures.',
    href: `${PAYSPLIT_REPO_URL}/blob/main/Deliverables/04-Product-Walkthrough-Script.md`,
  },
  {
    title: 'Project README',
    description:
      'Overview of the product, problem, deliverables, MVP scope, success measures and documentation links.',
    href: `${PAYSPLIT_REPO_URL}/blob/main/README.md`,
  },
]

export const PAYSPLIT_LEARNINGS: LearningCard[] = [
  {
    title: 'An expected payday is not confirmed income',
    principle:
      'A calendar date can send a reminder, but automation should only start from an actual detected and verified salary payment.',
  },
  {
    title: 'Automation needs a trusted trigger and explicit approval',
    principle:
      'Distribution should depend on reliable salary detection, a valid plan and user approval, with manual confirmation where detection is uncertain.',
  },
  {
    title: 'When a plan cannot be fulfilled, return the decision to the user',
    principle:
      'Shortfalls and income changes should pause distribution and request an approved revised plan instead of silently changing priorities or sending partial transfers.',
  },
  {
    title: 'Reliability is the product when money moves',
    principle:
      'Reconciliation, duplicate prevention and clear transaction states matter more than expanding scope with advice, investments or advanced budgeting.',
  },
]
