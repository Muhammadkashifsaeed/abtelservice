export type TechnicalArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type TechnicalArticle = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  capability: { title: string; href: string };
  ctaLabel: string;
  sections: TechnicalArticleSection[];
  checklist: string[];
  mistakes: string[];
  takeaways: string[];
  sources: { title: string; url: string }[];
  related: string[];
};

export const technicalArticles: TechnicalArticle[] = [
  {
    slug: 'data-center-deployment-readiness-checklist',
    title: 'Data Center Deployment Readiness Checklist',
    category: 'Deployment readiness',
    summary: 'A practical pre-deployment review for site access, racks, equipment, cabling records, coordination and issue ownership.',
    metaTitle: 'Data Center Deployment Readiness Checklist | ACS Insights',
    metaDescription: 'Prepare a data center deployment with a structured readiness review covering site access, racks, equipment, cabling records, coordination and open issues.',
    capability: { title: 'Data Center Deployment & Turn-Up', href: '/services/data-center-deployment' },
    ctaLabel: 'Discuss Deployment Readiness',
    sections: [
      { heading: 'Readiness is a set of verifiable prerequisites', paragraphs: [
        'A deployment date by itself does not establish that a work area is ready. Readiness is a review of prerequisites, dependencies, authorizations and records against the specific work package. The project owner or designated lead should define what “ready” means, who can confirm it and how exceptions are handled.',
        'Use the checklist below as a starting point. Adapt it to the facility, client procedures, contract scope and approved method of work. It is planning guidance, not a substitute for site rules, engineering direction or safety authorization.'
      ]},
      { heading: 'Confirm site and work-area readiness', paragraphs: ['Before mobilization, reconcile access, timing and physical work boundaries with the site contact. Verify that prerequisites are confirmed by the responsible party rather than inferred from a schedule.'], bullets: ['Confirm approved access, escort rules, work windows and check-in requirements.', 'Identify the work area, adjacent activities, staging restrictions and escalation contact.', 'Confirm that required permits, work authorizations and method statements are approved.', 'Check that environmental, power, cooling or network prerequisites assigned to others have a named owner and recorded status.'] },
      { heading: 'Prepare racks, equipment and materials', paragraphs: ['Use approved equipment schedules and rack elevations as the source of truth. Confirm that delivered items can be identified and matched to the planned work without copying sensitive asset data into uncontrolled notes.'], bullets: ['Reconcile equipment models and approved quantities against the work package.', 'Confirm rack location, available space, mounting requirements and power/network dependencies with the designated authority.', 'Record shortages, damage, substitutions or staging constraints as issues before installation.', 'Use client-approved asset labels and inventory systems; do not create parallel identifiers without agreement.'] },
      { heading: 'Make cabling and records traceable', paragraphs: ['Fiber and copper records should let the receiving team relate each installed link to approved endpoints and test evidence. Labels and port records must follow the customer’s naming scheme and current drawings; avoid exposing real identifiers in public examples.'], bullets: ['Confirm label format, placement, endpoint naming and who approves exceptions.', 'Map cable, panel and port references to the controlled record set.', 'Record test status, exceptions and evidence references against the correct work item.', 'Plan for as-built updates when the installed condition differs from the approved design.'] },
      { heading: 'Coordinate the work and close readiness issues', paragraphs: ['A readiness review is useful only when gaps have an owner and decision path. Keep a dated issue log with severity or priority rules agreed by the project, an owner, target date and closure evidence. Escalate blocking dependencies before the work window.', 'During deployment, capture progress in the approved system of record. At the end of each work package, reconcile installed items, deviations, test status and open actions with the client representative.'] },
    ],
    checklist: ['Access and work window confirmed', 'Work boundaries and dependencies reviewed', 'Equipment and materials reconciled', 'Labels and port records aligned to approved standards', 'Readiness checks assigned and recorded', 'Blocking issues owned or formally accepted', 'Evidence and turnover destinations agreed'],
    mistakes: ['Treating a calendar date as evidence that prerequisites are complete.', 'Using informal labels or local spreadsheets that conflict with controlled records.', 'Leaving exceptions without a named owner or disposition.', 'Including facility maps, credentials or live asset identifiers in public or unapproved files.'],
    takeaways: ['Define readiness against the approved work package.', 'Make each prerequisite and exception traceable to an owner.', 'Use customer-approved records and naming conventions.', 'Do not begin work that lacks required site authorization.'],
    sources: [],
    related: ['fiber-qc-documentation-best-practices', 'what-successful-operational-turnover-looks-like'],
  },
  {
    slug: 'fiber-qc-documentation-best-practices',
    title: 'Fiber QC and Documentation Best Practices',
    category: 'Fiber quality and records',
    summary: 'Build a useful fiber evidence trail from identification and inspection through test records, punch lists and as-built turnover.',
    metaTitle: 'Fiber QC and Documentation Best Practices | ACS Insights',
    metaDescription: 'Learn how to structure fiber identification, inspection and test records, traceability, issue tracking and as-built turnover documentation.',
    capability: { title: 'Validation, QA & Turnover', href: '/services/validation-turnover' },
    ctaLabel: 'Explore Validation & Turnover',
    sections: [
      { heading: 'Quality evidence starts with the approved acceptance plan', paragraphs: [
        'Fiber quality control is not a single instrument reading. The project specification should define the links in scope, test method, limits, equipment expectations, naming conventions and required evidence. The accepted method depends on the fiber type, link design, contract and applicable standards.',
        'The Fiber Optic Association’s reference materials describe inspection, cleaning and testing as part of fiber work and recommend retaining test records. Use the client’s approved specification and qualified technical direction where requirements differ.'
      ]},
      { heading: 'Identify each link without ambiguity', paragraphs: ['Use the approved cable, fiber, panel and port scheme consistently across labels, test files, issue logs and as-built records. A record should allow an authorized reviewer to find the corresponding physical link without publishing sensitive facility details.'], bullets: ['Capture approved cable and fiber identifiers, endpoint references and route or drawing references where permitted.', 'Record the label format and any approved deviation.', 'Use controlled revisions of drawings and port schedules.', 'Keep public examples anonymized; never publish real client names, site locations, diagrams or asset identifiers without written permission.'] },
      { heading: 'Keep inspection and test records complete', paragraphs: ['A useful evidence record identifies the item tested and enough context to interpret the result. Depending on the approved test plan, records can include date, operator, test equipment, reference method, wavelength, measured result, pass/fail criteria and file reference. Record calibration or equipment status only as required by the project procedure.', 'Inspection and cleaning are separate from optical testing. Follow the manufacturer’s and site-approved safety procedures for inspection equipment and never look into a fiber that may be carrying optical power.'] },
      { heading: 'Connect failures, retests and as-built changes', paragraphs: ['When a result fails or a condition differs from the design, link the issue to the affected work item and preserve the original result. Record disposition, corrective action, retest evidence and closure authority. Do not overwrite a failed result with a later pass; both belong in the traceable history.', 'At turnover, reconcile test files with the final link register and current as-built records. The package should identify missing evidence and unresolved items rather than imply complete acceptance.'] },
    ],
    checklist: ['Approved test scope, methods and criteria identified', 'Cable, fiber and endpoint references reconciled', 'Inspection and cleaning procedure followed', 'Test files linked to the correct link records', 'Failed results retained with corrective actions and retests', 'Punch-list status and exceptions current', 'As-built and turnover records reconciled'],
    mistakes: ['Treating a test file name as sufficient traceability.', 'Mixing results from different methods or test configurations without documenting the difference.', 'Deleting failed readings after a retest.', 'Publishing live diagrams, locations or customer asset identifiers.'],
    takeaways: ['Let the approved test plan define methods and acceptance criteria.', 'Preserve a link between physical identification, test results and issue history.', 'Keep the evidence set complete and appropriately protected.', 'Describe ACS support as documentation/validation support only where it is in scope; do not imply commissioning authority.'],
    sources: [
      { title: 'FOA Reference Guide: Fiber Optic Testing', url: 'https://www.foa.org/tech/ref/basic/test.html' },
      { title: 'FOA Fiber U Quickstart: Testing and Documentation', url: 'https://foa.org/tech/ref/quickstart/test.html' },
    ],
    related: ['data-center-deployment-readiness-checklist', 'what-successful-operational-turnover-looks-like'],
  },
  {
    slug: 'why-infrastructure-as-code-matters-in-hybrid-data-centers',
    title: 'Why Infrastructure-as-Code Matters in Hybrid Data Centers',
    category: 'Infrastructure automation',
    summary: 'How versioned, reviewed configuration can improve repeatability across hybrid environments while keeping change control and validation in view.',
    metaTitle: 'Infrastructure as Code for Hybrid Data Centers | ACS Insights',
    metaDescription: 'Understand Infrastructure as Code, version control, reusable configuration, drift review, change approval, validation and rollback planning for hybrid environments.',
    capability: { title: 'Infrastructure Automation & IaC', href: '/services/infrastructure-automation' },
    ctaLabel: 'Explore Infrastructure Automation',
    sections: [
      { heading: 'Infrastructure as Code makes intended state reviewable', paragraphs: [
        'Infrastructure as Code (IaC) represents some infrastructure configuration in machine-readable files that can be reviewed, versioned and applied through tools. It can cover cloud resources, platform configuration and selected network or systems settings, depending on platform support and organizational policy.',
        'IaC does not automatically make a change safe. A template can be wrong, incomplete or incompatible with a target environment. Teams still need ownership, peer review, approval, validation and an operational plan appropriate to the change.'
      ]},
      { heading: 'Use version control and reusable configuration carefully', paragraphs: ['Version history helps teams see what changed and why, compare proposed and deployed configuration, and restore a prior revision when an approved recovery plan calls for it. Reusable modules can reduce repeated manual authoring, but shared components also increase the impact of a defect.'], bullets: ['Separate reusable modules from environment-specific values.', 'Use review gates and permissions that match the change risk.', 'Protect credentials and secrets with approved secret-management processes; do not commit them to source control.', 'Record tool versions, inputs and target environment so the run can be understood later.'] },
      { heading: 'Detect and resolve drift as a managed activity', paragraphs: ['Drift means the deployed state differs from the configuration the team expects to manage. AWS CloudFormation documentation, for example, describes drift detection for supported resources and recommends regular checks as an operational practice. Capabilities vary by platform; a drift report is not a universal guarantee that every setting is detected.', 'Agree on how drift is classified: intentional emergency changes, approved out-of-band work, unmanaged change or detection limitations. Reconcile each finding through the client’s change process before applying code that could overwrite an intentional state.'] },
      { heading: 'Design for validation and recovery', paragraphs: ['A deployment pipeline should make inputs and planned actions reviewable before execution. Use a non-production or limited-scope validation path when available, then verify the resulting configuration against agreed checks. Define who can approve production execution, what evidence is retained and which recovery actions are feasible for the target service.', 'In hybrid environments, account for different APIs, control planes, maintenance windows and ownership boundaries. Some physical or vendor-managed infrastructure may not be safely or fully managed through IaC. Document those boundaries instead of implying complete automation.'] },
    ],
    checklist: ['Configuration stored in an approved version-control location', 'Changes reviewed by the correct technical owners', 'Secrets handled outside plain configuration files', 'Platform support and resource coverage understood', 'Drift findings classified and assigned', 'Production approval and change window confirmed', 'Validation and recovery approach documented'],
    mistakes: ['Treating an IaC plan as proof that an operation is safe.', 'Applying a shared module change without assessing every consuming environment.', 'Automatically overwriting drift before understanding why it occurred.', 'Promising identical behavior across platforms with different APIs and resource coverage.'],
    takeaways: ['IaC provides a reviewable representation of intended configuration.', 'Versioning and reuse help only when review and ownership are defined.', 'Drift detection has platform-specific scope and limitations.', 'Production changes still require authorization, validation and recovery planning.'],
    sources: [
      { title: 'NIST SP 800-128: Guide for Security-Focused Configuration Management', url: 'https://csrc.nist.gov/pubs/sp/800/128/upd1/final' },
      { title: 'AWS CloudFormation Best Practices: Drift Detection', url: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/best-practices.html' },
    ],
    related: ['network-deployment-approved-change-verification', 'monitoring-before-go-live'],
  },
  {
    slug: 'network-deployment-approved-change-verification',
    title: 'Network Deployment: From Approved Change to Verification',
    category: 'Network deployment',
    summary: 'A controlled path for moving from a reviewed network change through implementation records, validation evidence and operational handoff.',
    metaTitle: 'Network Deployment: Approved Change to Verification | ACS Insights',
    metaDescription: 'Plan network changes with baselines, approvals, rollback ownership, implementation records, verification evidence and operational handoff.',
    capability: { title: 'Network Infrastructure & Automation', href: '/services/network-automation' },
    ctaLabel: 'Explore Network Automation',
    sections: [
      { heading: 'Start from a known baseline and approved scope', paragraphs: [
        'A network change should identify the affected devices, interfaces, services and dependencies using authorized records. Capture the current baseline or source-of-truth reference before implementation. NIST describes configuration change control as a process with approval stages for modifying an established, documented baseline and then updating that baseline.',
        'The change record should state the intended result, constraints, test plan, maintenance window, affected owners and approval status. This article is general guidance: the client’s change process determines who may approve or execute a production change.'
      ]},
      { heading: 'Plan implementation and rollback ownership', paragraphs: ['A rollback plan is only useful when it is technically feasible, time-bounded and assigned to someone with authority and access. Define decision thresholds, rollback triggers, dependencies, expected restoration steps and the party authorized to call for a rollback. If reversal is not straightforward, document an alternative recovery or mitigation path.'], bullets: ['Confirm the approved configuration and the exact change boundary.', 'Review dependencies, sequencing, peer review and configuration backups as required.', 'Identify the implementer, verifier, approver and escalation path.', 'Record stop conditions and when the team must pause for a decision.'] },
      { heading: 'Record the work and verify against acceptance criteria', paragraphs: ['During execution, record timestamps, change references, deviations and outcomes in the system of record. Afterward, verify both the requested function and relevant neighboring services based on the approved test plan. A successful command response alone may not demonstrate end-to-end service behavior.', 'Keep evidence proportionate and secure. It may include sanitized command outputs, test results, monitoring observations or updated diagrams. Store sensitive configuration and identifiers only in approved locations with appropriate access.'] },
      { heading: 'Close the change with an operational handoff', paragraphs: ['Compare the resulting state with the intended baseline, update controlled records and link any follow-up issue. The receiving operations team should know what changed, what was verified, what remains open and which escalation path applies. Close the change only under the client’s defined acceptance and approval process.'] },
    ],
    checklist: ['Approved change record and defined scope', 'Baseline and dependencies identified', 'Implementation and verification roles assigned', 'Rollback or recovery approach reviewed and owned', 'Execution evidence stored in the approved record', 'Validation criteria and outcomes documented', 'As-built records and operational owners updated'],
    mistakes: ['Starting because a window is booked when authorization is still pending.', 'Assuming the implementer can also approve or accept the change.', 'Writing a rollback plan without testing its feasibility or assigning an owner.', 'Closing a change while known deviations are absent from the record.'],
    takeaways: ['Production changes require the appropriate client authorization.', 'Baselines, approvals and verification criteria should be explicit.', 'Record deviations and test outcomes as part of the change history.', 'Handoff includes ownership and open issues, not only a configuration file.'],
    sources: [{ title: 'NIST CSRC Glossary: Configuration Change', url: 'https://csrc.nist.gov/glossary/term/configuration_change' }],
    related: ['why-infrastructure-as-code-matters-in-hybrid-data-centers', 'what-successful-operational-turnover-looks-like'],
  },
  {
    slug: 'what-successful-operational-turnover-looks-like',
    title: 'What Successful Operational Turnover Looks Like',
    category: 'Operational readiness',
    summary: 'A practical view of turnover records, runbooks, open issues, ownership, acceptance and the boundary between readiness support and commissioning authority.',
    metaTitle: 'Operational Turnover: Records, Roles and Acceptance | ACS Insights',
    metaDescription: 'Plan operational turnover with current runbooks, inventories, validation evidence, open issues, ownership, escalation and acceptance records.',
    capability: { title: 'Validation, QA & Turnover', href: '/services/validation-turnover' },
    ctaLabel: 'Explore Validation & Turnover',
    sections: [
      { heading: 'Turnover transfers context and responsibility', paragraphs: [
        'Operational turnover is a managed transition from project delivery to the people who will own or operate the resulting environment. A file transfer alone does not establish acceptance. The receiving organization needs current records, an explanation of deviations, known open risks and a clear statement of which responsibilities transfer and when.',
        'Data center commissioning and formal acceptance can involve designated owners, engineers, commissioning authorities and operations teams. ACS support for records or readiness does not make ACS the commissioning authority or acceptance signatory unless a written agreement explicitly assigns that role and the qualifications are verified.'
      ]},
      { heading: 'Assemble a controlled turnover package', paragraphs: ['Agree the package index early, with a document owner, revision and acceptance status for each item. Typical records may include approved as-built drawings, asset inventories, configuration records, test evidence, operating procedures, vendor material and training records when these are in scope. The project contract and owner requirements decide what is required.'], bullets: ['Current record set with controlled revisions and clear ownership.', 'Runbooks or procedures reviewed by the operating team that will use them.', 'Test and validation evidence mapped to acceptance requirements.', 'Open issues, exceptions and risks with owners and dispositions.', 'Escalation routes, support boundaries and contact responsibilities.', 'Acceptance checklist, required approvals and outstanding conditions.'] },
      { heading: 'Make open issues visible instead of hiding them', paragraphs: ['Separate closed items from accepted exceptions and unresolved work. For each open issue, record impact, owner, next action, target date or decision point and escalation route. If an issue blocks acceptance, identify the authority that can approve a conditional handoff; do not imply acceptance on the owner’s behalf.', 'Where teams rely on monitoring or operational support, document alert ownership, response expectations, coverage windows and service boundaries. These details must be agreed rather than inferred from a dashboard or phone number.'] },
      { heading: 'Rehearse the handoff with the receiving team', paragraphs: ['A structured review gives the operations team a chance to find missing context while project participants can still answer questions. Walk through key records, demonstrate where evidence is stored, clarify who maintains each document and capture follow-up actions. Training, commissioning, acceptance and ongoing operations remain distinct responsibilities unless the project explicitly combines them.'] },
    ],
    checklist: ['Turnover scope and acceptance authority agreed', 'Document index and owners assigned', 'Runbooks and inventories reviewed with operations', 'Test evidence mapped to requirements', 'Open issues and accepted exceptions recorded', 'Escalation and support boundaries defined', 'Handoff review completed and decisions captured'],
    mistakes: ['Equating document delivery with formal acceptance.', 'Calling an environment commissioned when that authority was not assigned.', 'Hiding open issues in an appendix or informal email thread.', 'Promising ongoing support without an agreed coverage model.'],
    takeaways: ['Define the receiving team and acceptance authority early.', 'Keep records current, controlled and tied to requirements.', 'Make unresolved work and conditional acceptance explicit.', 'Treat readiness support, commissioning authority and ongoing operations as separate roles.'],
    sources: [
      { title: 'Uptime Institute Journal: Improve Project Success Through Mission Critical Commissioning', url: 'https://journal.uptimeinstitute.com/improve-project-success-through-mission-critical-commissioning/' },
      { title: 'Uptime Institute Journal: Start With the End in Mind', url: 'https://journal.uptimeinstitute.com/best-practice-is-to-start-with-the-end-in-mind/' },
    ],
    related: ['fiber-qc-documentation-best-practices', 'data-center-deployment-readiness-checklist'],
  },
  {
    slug: 'monitoring-before-go-live',
    title: 'Monitoring Before Go-Live',
    category: 'Observability and operations',
    summary: 'Plan signals, dashboards, alert ownership, escalation and operational validation before a service enters its agreed live state.',
    metaTitle: 'Monitoring Before Go-Live: Operational Readiness | ACS Insights',
    metaDescription: 'Plan monitoring requirements, logs, metrics, dashboards, alert ownership, escalation paths and runbooks before go-live.',
    capability: { title: 'Observability & Operations', href: '/services/observability-operations' },
    ctaLabel: 'Explore Observability & Operations',
    sections: [
      { heading: 'Monitoring is an operating model as well as a toolset', paragraphs: [
        'Before go-live, agree which services and dependencies matter, what signals are available, how health is interpreted and who responds. Google’s SRE guidance distinguishes signals about internal behavior from externally visible checks; both perspectives can be useful because one may expose symptoms the other cannot.',
        'The appropriate monitoring design depends on workload risk, architecture, client policy and support arrangements. A dashboard does not create an on-call function, and an alert does not establish a response guarantee.'
      ]},
      { heading: 'Choose signals with a clear operational question', paragraphs: ['Define what each metric, log, event or probe helps the operator decide. Instrument only what can be collected, retained, protected and acted on within the agreed environment. Microsoft’s monitoring guidance recommends naming the responsible team, expected action and escalation path for alerts, and including useful diagnostic context.'], bullets: ['Metrics: trends and threshold signals tied to service behavior or resource condition.', 'Logs and events: detailed records for investigation, with access and retention controls.', 'External checks: observations of user-facing or service endpoints where applicable.', 'Dashboards: a concise view of status, dependencies, recent change and relevant links.'] },
      { heading: 'Assign alert ownership and escalation before launch', paragraphs: ['For each alert, specify its condition, severity, first responder, expected action, notification route, escalation path and runbook. Decide which conditions generate a page, ticket or informational signal. Test routing with the teams who will receive it and document coverage hours; if a responder group or 24/7 service is not confirmed, do not describe it as available.', 'Set alert thresholds with workload owners and validate them against representative observations where feasible. Excessively noisy alerts can make meaningful signals harder to act on, while overly broad thresholds may hide conditions the team intended to detect.'] },
      { heading: 'Validate the operating path, not just the dashboard', paragraphs: ['Before go-live, test that telemetry arrives, labels and time context are useful, dashboards point to the right resources, notifications reach accountable recipients and runbooks match the deployed version. Record gaps and risk decisions. Verify access, retention and security handling against the client’s requirements.', 'Use a go-live checklist with named owners and acceptance criteria. “Monitoring configured” should mean the agreed signals and response path were checked, not that every possible failure mode is detectable.'] },
    ],
    checklist: ['Critical services and dependencies in scope', 'Signals and data sources agreed', 'Dashboards show useful current context', 'Alerts have named owners and response paths', 'Escalation and support coverage documented', 'Runbooks correspond to the current deployment', 'Telemetry and notification path tested before go-live'],
    mistakes: ['Treating dashboard availability as proof that alerts reach an owner.', 'Routing every condition as urgent without severity and response expectations.', 'Assuming monitoring covers failures outside its instruments or data sources.', 'Implying 24/7 monitoring where coverage has not been contracted and staffed.'],
    takeaways: ['Design observability alongside deployment and operations.', 'Make every alert actionable, owned and routed.', 'Test telemetry, notifications and runbooks before go-live.', 'State support hours and response commitments only when approved.'],
    sources: [
      { title: 'Google SRE Book: Monitoring Distributed Systems', url: 'https://sre.google/sre-book/monitoring-distributed-systems/' },
      { title: 'Microsoft Learn: Best Practices for Monitoring and Diagnostics', url: 'https://learn.microsoft.com/en-us/azure/architecture/best-practices/monitoring' },
    ],
    related: ['what-successful-operational-turnover-looks-like', 'why-infrastructure-as-code-matters-in-hybrid-data-centers'],
  },
];

export function getTechnicalArticle(slug: string): TechnicalArticle | undefined {
  return technicalArticles.find((article) => article.slug === slug);
}

export function getReadingTime(article: TechnicalArticle): number {
  const words = [article.title, article.summary, ...article.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.bullets ?? [])]), ...article.checklist, ...article.mistakes, ...article.takeaways]
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}
