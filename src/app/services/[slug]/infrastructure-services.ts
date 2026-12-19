export type InfrastructureService = {
  number: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  overview: string;
  scene: string;
  useCases: readonly string[];
  scope: readonly string[];
  clientInputs: readonly string[];
  deliverables: readonly string[];
  tools: readonly string[];
  qualityGates: readonly string[];
  assumptions: readonly string[];
  responsibilities: readonly string[];
  acceptance: readonly string[];
  faqs: readonly { question: string; answer: string }[];
  related: readonly string[];
  cta: string;
};

export const infrastructureServices = [
  {
    number: '01',
    slug: 'data-center-deployment',
    title: 'Data Center Deployment & Turn-Up',
    metaTitle: 'Data Center Deployment & Turn-Up Services for IT | ACS',
    metaDescription: 'Coordinate data center deployment, rack readiness, approved connectivity checks, evidence and turnover documentation with ACS for infrastructure teams.',
    lead: 'Coordinate infrastructure readiness from installation through controlled turn-up.',
    overview: 'ACS can support defined deployment work packages that connect field coordination, equipment readiness and traceable records. Physical installation activities are related to DevOps delivery through repeatable checklists, documented evidence and a clear handoff; they are not described as DevOps by themselves.',
    scene: 'deployment',
    useCases: [
      'A planned rack or equipment deployment needs readiness checks against current site documents.',
      'A project team needs fiber and copper labels checked against approved schedules and port records.',
      'An authorized connectivity turn-up needs agreed checks, evidence and issue escalation.',
    ],
    scope: [
      'Review approved rack, equipment, connectivity and deployment documentation.',
      'Check equipment, rack, fiber and copper label readiness against the supplied records.',
      'Coordinate deployment schedules, prerequisites and identified dependencies.',
      'Perform only the connectivity checks approved for the work package.',
      'Record evidence, identify issues and escalate them to the designated project owner.',
    ],
    clientInputs: [
      'Approved work package, site access, safety procedures and named authority contacts.',
      'Current rack layouts, equipment lists, port mappings, cable schedules and labeling standards.',
      'Deployment windows, connectivity check procedures and escalation paths.',
      'Project acceptance criteria and the required evidence format.',
    ],
    deliverables: [
      'Readiness checklist.',
      'Asset and port records.',
      'Deployment evidence.',
      'Issue log.',
      'Turnover inputs.',
    ],
    tools: [
      'Client-approved rack, asset, port and cabling records.',
      'Approved fiber and copper verification methods for the defined checks.',
      'Deployment schedules, readiness checklists and issue logs.',
    ],
    qualityGates: [
      'Readiness checklist reviewed against the current approved documentation.',
      'Asset, port and cable labels cross-checked against supplied records.',
      'Connectivity checks performed only when explicitly included and authorized.',
      'Evidence and unresolved issues reviewed with the designated project contact.',
    ],
    assumptions: [
      'Required equipment, current documentation and approved access are available before the scheduled work.',
      'The client or designated project authority provides the deployment window and site prerequisites.',
      'Changes outside the approved checklist are treated as a scope decision, not assumed work.',
    ],
    responsibilities: [
      'ACS works only within the approved package and authorized responsibilities.',
      'The client or project authority retains control of site access, safety rules and production authorization.',
      'The client designates contacts to resolve blockers and review evidence.',
    ],
    acceptance: [
      'The agreed checklist and evidence are delivered in the requested format.',
      'Records and open issues are reviewed against the project acceptance criteria.',
      'Completion is accepted by the client-designated representative.',
    ],
    faqs: [
      { question: 'Does this service include formal commissioning?', answer: 'The proposed scope covers readiness, approved checks, evidence and turnover inputs. Formal commissioning authority is not implied and must be separately verified and authorized.' },
      { question: 'Can ACS perform connectivity changes during turn-up?', answer: 'Only when the specific change is included in the agreed scope and explicitly authorized by the client or designated authority.' },
      { question: 'What should be ready before deployment support begins?', answer: 'The approved work package, current rack and cabling documents, site access, deployment window, check procedures and escalation contacts.' },
    ],
    related: ['network-automation', 'validation-turnover'],
    cta: 'Request Deployment Support',
  },
  {
    number: '02',
    slug: 'network-automation',
    title: 'Network Infrastructure & Automation',
    metaTitle: 'Network Infrastructure & Automation | ACS',
    metaDescription: 'Plan documented network implementation, configuration baselines, approved cutovers, validation and handoff around an agreed ACS project scope.',
    lead: 'Build consistent, documented and repeatable network deployments.',
    overview: 'Network implementation support can combine switching and routing work, VLAN and IP/VLAN planning, configuration baselines and repeatable validation. Any production change or cutover remains subject to the client’s explicit authorization and approved change process.',
    scene: 'network',
    useCases: [
      'A new site or data hall needs network implementation planning aligned with approved addressing and connectivity requirements.',
      'A project team needs configuration standards and templates reviewed before deployment.',
      'An approved network cutover requires documented change, rollback and verification steps.',
    ],
    scope: [
      'Review switching, routing, VLAN and IP/VLAN requirements supplied by the client.',
      'Prepare or document configuration baselines and approved templates.',
      'Plan cutover steps, dependencies, change controls and rollback approach.',
      'Support approved implementation activities within the defined change window.',
      'Capture network verification outputs, configuration backups and handoff notes.',
    ],
    clientInputs: [
      'Current network diagrams, addressing plans, VLAN requirements and configuration standards.',
      'Named network owners, authorized access method and approved change window.',
      'Change approval, escalation contacts and rollback decision authority.',
      'Required verification criteria and documentation formats.',
    ],
    deliverables: [
      'Network diagrams.',
      'Approved configuration templates.',
      'Change plans and rollback steps.',
      'Validation output.',
      'Configuration backups.',
      'Handoff notes.',
    ],
    tools: [
      'Client-approved network diagrams, addressing and VLAN plans.',
      'Configuration baselines and version-controlled templates where agreed.',
      'Client-authorized verification and backup procedures.',
    ],
    qualityGates: [
      'Addressing, VLAN and connectivity assumptions reviewed with the network owner.',
      'Configuration changes peer-reviewed and approved before a cutover.',
      'Rollback steps and decision authority confirmed before implementation.',
      'Post-change verification output and backup records reviewed against agreed criteria.',
    ],
    assumptions: [
      'The client supplies accurate topology, addressing and configuration information.',
      'Change windows, maintenance constraints and rollback criteria are agreed in advance.',
      'Required devices and access are available through client-authorized channels.',
    ],
    responsibilities: [
      'ACS does not independently modify a client production network without explicit authorization.',
      'The client network owner approves configurations, access, change windows and rollback decisions.',
      'The client provides an escalation contact for risks or unexpected network behavior.',
    ],
    acceptance: [
      'Approved diagrams, templates and change records are delivered as scoped.',
      'Verification output is recorded against the agreed criteria.',
      'The designated network owner reviews and accepts the handoff package.',
    ],
    faqs: [
      { question: 'Can ACS make production network changes?', answer: 'Only when explicitly authorized by the client and included in an agreed change scope, with the change window and rollback authority defined.' },
      { question: 'Does this include VLAN and IP planning?', answer: 'The proposed capability includes support for VLAN and IP/VLAN planning using requirements and approvals provided by the client.' },
      { question: 'How are network changes verified?', answer: 'Verification methods and acceptance criteria are agreed with the network owner, and the resulting outputs are documented for review.' },
    ],
    related: ['data-center-deployment', 'infrastructure-automation'],
    cta: 'Discuss Your Network Scope',
  },
  {
    number: '03',
    slug: 'infrastructure-automation',
    title: 'Infrastructure Automation & IaC',
    metaTitle: 'Infrastructure Automation & IaC for Data Centers | ACS',
    metaDescription: 'Automate infrastructure provisioning with version-controlled IaC, reusable workflows, deployment validation and operational handoff for IT teams.',
    lead: 'Reduce manual effort and configuration drift through controlled automation.',
    overview: 'Infrastructure automation turns approved configuration into reviewed, repeatable workflows. Version control, validation and ownership instructions help teams trace changes and understand how provisioning is performed; any implementation remains specific to the client’s environment and approvals.',
    scene: 'automation',
    useCases: [
      'Repeated environment builds rely on manual steps that need to be made reviewable and repeatable.',
      'Infrastructure code needs a repository structure, review workflow or reusable module plan.',
      'A deployment pipeline needs validation checks and documented rollback steps.',
    ],
    scope: [
      'Review current provisioning steps, configuration standards and environment dependencies.',
      'Define version control, review and change practices for infrastructure code.',
      'Develop or refine reusable infrastructure-as-code modules and automation scripts.',
      'Add validation tests or pipeline checks appropriate to the agreed environment.',
      'Document deployment, rollback and ongoing ownership instructions.',
    ],
    clientInputs: [
      'Target architecture, environment inventory and approved configuration requirements.',
      'Repository access, branching and review policies, and authorized credentials or secret-handling process.',
      'Current manual procedures, dependencies, state-management expectations and change controls.',
      'Validation criteria, deployment approvals and ownership contacts.',
    ],
    deliverables: [
      'Repository and reviewed code.',
      'Reusable modules.',
      'Runbooks.',
      'Validation tests.',
      'Deployment and rollback notes.',
      'Ownership instructions.',
    ],
    tools: [
      'Infrastructure as Code, including Terraform where appropriate and agreed.',
      'Configuration management such as Ansible where suitable to the environment.',
      'Version control, automation scripts and validation pipelines selected for the project.',
    ],
    qualityGates: [
      'Requirements and environment assumptions reviewed before automation is written.',
      'Infrastructure code and module changes reviewed through the agreed approval process.',
      'Validation tests run against the agreed checks before deployment.',
      'Deployment and rollback steps documented and reviewed with the designated owner.',
    ],
    assumptions: [
      'The client provides an accurate target architecture and an authorized development environment.',
      'Repository, state and secret-management approaches are agreed before implementation.',
      'Production execution requires the client’s approval and applicable change controls.',
    ],
    responsibilities: [
      'The client owns approval of infrastructure changes, credentials and production access.',
      'The client designates maintainers and reviewers for repositories and automation workflows.',
      'ACS documents assumptions, validation results and handoff instructions within the agreed scope.',
    ],
    acceptance: [
      'Code, modules, tests and runbooks match the agreed repository and documentation standards.',
      'Specified validation checks pass or exceptions are documented for client review.',
      'The client-designated owner reviews the handoff and ownership instructions.',
    ],
    faqs: [
      { question: 'Which IaC tools are used?', answer: 'Terraform is one possible example where appropriate; configuration management such as Ansible may also be considered. Tool choice depends on the environment and approved scope and does not imply a vendor partnership or certification.' },
      { question: 'Does automation include production deployment?', answer: 'Production execution is not assumed. It requires an agreed scope, client authorization and the applicable change controls.' },
      { question: 'How does IaC help with configuration consistency?', answer: 'Reviewed, version-controlled code and repeatable workflows can make intended changes easier to trace and validate. Results depend on the project requirements and operating practices.' },
    ],
    related: ['network-automation', 'platform-engineering'],
    cta: 'Review an Automation Opportunity',
  },
  {
    number: '04',
    slug: 'platform-engineering',
    title: 'Cloud & Platform Engineering',
    metaTitle: 'Cloud & Platform Engineering for IT Infrastructure | ACS',
    metaDescription: 'Plan cloud and platform engineering for on-premises, hybrid or cloud environments, with provisioning, CI/CD and documented handoff for teams.',
    lead: 'Create repeatable platforms for on-premises, hybrid and cloud workloads.',
    overview: 'Platform engineering connects infrastructure provisioning with application delivery needs. A defined scope can cover Linux and virtualized environments, containerized workloads, CI/CD and deployment controls, with environment decisions and integration points reviewed by the client.',
    scene: 'platform',
    useCases: [
      'A team needs repeatable environments across on-premises, hybrid or cloud workloads.',
      'Platform provisioning and application delivery need a documented integration plan.',
      'A deployment workflow needs pipeline configuration, approvals or handoff documentation.',
    ],
    scope: [
      'Review platform requirements, workload constraints and environment dependencies.',
      'Plan Linux, virtualization or containerized environments within the approved architecture.',
      'Support platform provisioning and source-control or CI/CD workflow configuration.',
      'Define deployment controls and integration points between application and infrastructure teams.',
      'Document secrets-management integration inputs and handoff materials without making security guarantees.',
    ],
    clientInputs: [
      'Approved architecture, workload requirements, environment inventory and capacity assumptions.',
      'Platform, source-control, pipeline and access standards selected by the client.',
      'Application dependencies, release process, deployment approvals and rollback requirements.',
      'Security review requirements and designated platform/application owners.',
    ],
    deliverables: [
      'Architecture and environment plans.',
      'Pipeline configuration.',
      'Documented deployments.',
      'Security review inputs.',
      'Handoff materials.',
    ],
    tools: [
      'Linux and virtualized environments as defined by the target architecture.',
      'Container platforms, source control and CI/CD categories selected for the project.',
      'Client-approved secrets-management integration and deployment controls.',
    ],
    qualityGates: [
      'Architecture and workload assumptions reviewed with platform and application owners.',
      'Environment and pipeline changes reviewed before controlled deployment.',
      'Deployment and rollback behavior checked against the agreed test criteria.',
      'Security review inputs and handoff documentation provided for client review.',
    ],
    assumptions: [
      'The client approves the target environment, technology choices and access model.',
      'Application requirements, dependencies and deployment ownership are available for review.',
      'Security and compliance decisions remain subject to client policies and review.',
    ],
    responsibilities: [
      'The client owns platform architecture approval, cloud accounts, access and security decisions.',
      'Application owners provide dependencies, release expectations and test criteria.',
      'ACS works within defined access and deployment authority; no compliance outcome is guaranteed.',
    ],
    acceptance: [
      'Architecture, environment and pipeline outputs match the agreed scope.',
      'Deployment checks and documentation are reviewed against agreed criteria.',
      'Client-designated platform and application owners accept the handoff materials.',
    ],
    faqs: [
      { question: 'Does platform engineering include cloud migration?', answer: 'The proposed scope covers platform and environment engineering. Any migration work must be separately defined, assessed and approved for the project.' },
      { question: 'Which container or cloud providers are supported?', answer: 'Specific platforms are selected with the client based on the approved architecture. This page does not claim a vendor partnership or certification.' },
      { question: 'Does ACS guarantee security or compliance?', answer: 'No security or compliance guarantee is made. Security requirements and review outcomes remain subject to client policies, approved controls and the agreed scope.' },
    ],
    related: ['infrastructure-automation', 'observability-operations'],
    cta: 'Plan a Platform Deployment',
  },
  {
    number: '05',
    slug: 'observability-operations',
    title: 'Observability & Operations',
    metaTitle: 'Observability & Operations for IT Infrastructure | ACS',
    metaDescription: 'Improve IT infrastructure observability with monitoring, logs, metrics, alert workflows and operational runbooks tailored to your environment.',
    lead: 'Improve operational visibility and readiness before infrastructure enters service.',
    overview: 'Observability and operations work organizes the signals and procedures teams use to understand service conditions and respond to incidents. Monitoring, alert ownership, escalation and support coverage are defined for each project and documented in its Statement of Work (SOW).',
    scene: 'observability',
    useCases: [
      'A platform transition needs monitoring inventory and alert ownership clarified before handoff.',
      'Logs, metrics and dashboards need to reflect agreed operational questions.',
      'Incident escalation or backup and restore verification needs to be documented in runbooks.',
    ],
    scope: [
      'Review monitoring, log and metric sources relevant to the agreed infrastructure scope.',
      'Define dashboard and alert-routing requirements with designated service owners.',
      'Document incident escalation workflows and operational runbooks.',
      'Support backup and restore verification when included in the approved scope.',
      'Define service reporting, operational hours and support coverage in the individual SOW.',
    ],
    clientInputs: [
      'System inventory, service ownership, current monitoring sources and operational objectives.',
      'Alert thresholds, notification paths, escalation contacts and incident definitions.',
      'Backup procedures, restore criteria and authorized test windows where applicable.',
      'SOW decisions covering operational hours, responsibilities and support coverage.',
    ],
    deliverables: [
      'Monitoring inventory.',
      'Alert routing.',
      'Dashboards.',
      'Runbooks.',
      'Incident procedures.',
      'Agreed service reporting.',
    ],
    tools: [
      'Monitoring, logs and metrics categories selected for the client environment.',
      'Dashboard and alert-routing workflows agreed with service owners.',
      'Client-approved incident, backup and restore procedures.',
    ],
    qualityGates: [
      'Signal sources and ownership reviewed against the in-scope system inventory.',
      'Alerts and dashboards reviewed with the designated operations contacts.',
      'Incident escalation and backup/restore checks follow approved procedures.',
      'Hours, escalation responsibilities and coverage are recorded in the SOW.',
    ],
    assumptions: [
      'Monitoring access, system ownership and existing procedures are supplied or approved by the client.',
      'Backup and restore testing is performed only when authorized and scheduled.',
      'Operational hours and support coverage are defined per SOW; 24/7 support is not implied.',
    ],
    responsibilities: [
      'The client identifies service owners, escalation decision-makers and notification recipients.',
      'The client approves monitoring access, alert thresholds and any operational changes.',
      'ACS responsibilities, hours and coverage are limited to the signed SOW.',
    ],
    acceptance: [
      'Inventory, dashboards, routing and runbooks are delivered as agreed.',
      'The client reviews alert ownership, escalation paths and defined reporting.',
      'Operational coverage and completion criteria match the individual SOW.',
    ],
    faqs: [
      { question: 'Does this include 24/7 monitoring or support?', answer: 'No universal or 24/7 coverage is promised. Operational hours, escalation responsibilities and support coverage must be explicitly defined in the individual SOW.' },
      { question: 'Can ACS configure alerts and dashboards?', answer: 'The proposed scope includes monitoring and alerting design, dashboards and related workflows, subject to client-approved tools, access and responsibilities.' },
      { question: 'Is backup and restore testing included?', answer: 'It may be included when defined in scope, approved by the client and performed under the applicable change and recovery procedures.' },
    ],
    related: ['platform-engineering', 'validation-turnover'],
    cta: 'Assess Operational Readiness',
  },
  {
    number: '06',
    slug: 'validation-turnover',
    title: 'Validation, QA & Turnover',
    metaTitle: 'Data Center Validation, QA & Turnover Services | ACS',
    metaDescription: 'Get infrastructure QA and validation, test evidence, punch-list tracking and turnover documentation for data center projects with ACS support.',
    lead: 'Make infrastructure delivery traceable, testable and ready for turnover.',
    overview: 'Validation and turnover support organizes inspection results, approved test evidence, issue status and as-built inputs for review. It supports a traceable operational handoff but does not imply formal commissioning authority or acceptance authority for ACS.',
    scene: 'validation',
    useCases: [
      'Installation work needs checklists and evidence organized against approved requirements.',
      'Cable, asset or configuration records need an audit and issue status review.',
      'A project is preparing a readiness summary and handoff package for the receiving team.',
    ],
    scope: [
      'Verify installation quality against the supplied approved checklist and criteria.',
      'Audit cable and asset records within the agreed boundary.',
      'Review approved test evidence, change documentation and open punch-list items.',
      'Track issue status and prepare as-built inputs and readiness summaries.',
      'Assemble a handoff package for review and acceptance by the designated authority.',
    ],
    clientInputs: [
      'Approved drawings, installation standards, asset lists and inspection criteria.',
      'Test procedures and evidence produced by authorized project participants.',
      'Issue severity rules, punch-list owners and change documentation.',
      'Handoff format, acceptance authority and operational receiving contacts.',
    ],
    deliverables: [
      'Inspection checklists.',
      'Test-evidence register.',
      'Defect status.',
      'As-built inputs.',
      'Readiness summary.',
      'Acceptance package.',
    ],
    tools: [
      'Client-approved inspection standards, drawings and asset records.',
      'Test-evidence registers, issue logs and change documentation.',
      'Handoff and acceptance formats specified by the project authority.',
    ],
    qualityGates: [
      'Inspection checks trace to approved requirements and supplied documentation.',
      'Test evidence is reviewed for completeness and linked to the defined item or activity.',
      'Defects, exceptions and open items are clearly recorded with ownership status.',
      'The receiving authority reviews the readiness summary and acceptance package.',
    ],
    assumptions: [
      'Current approved drawings, criteria and evidence are provided by the responsible project parties.',
      'Formal test execution is performed only when explicitly included and authorized.',
      'Acceptance authority and disposition of open issues are assigned by the client or project owner.',
    ],
    responsibilities: [
      'ACS organizes and reviews evidence within the agreed QA support scope.',
      'The client or designated authority defines technical acceptance and commissioning responsibilities.',
      'Installation owners resolve defects and approve changes or exceptions.',
    ],
    acceptance: [
      'Agreed checklists, evidence registers and handoff materials are complete for the defined scope.',
      'Open items and exceptions are clearly documented for authority review.',
      'Final acceptance remains with the client-designated acceptance or commissioning authority.',
    ],
    faqs: [
      { question: 'Does ACS act as the commissioning authority?', answer: 'No commissioning authority is implied. ACS can provide scoped QA, evidence organization and turnover support; any formal commissioning authority requires verified authorization and explicit agreement.' },
      { question: 'Does validation mean every test is performed by ACS?', answer: 'No. Scope may include review of approved test evidence and defined inspections. Test execution responsibilities must be stated in the project scope.' },
      { question: 'Who accepts the handoff package?', answer: 'The client or project owner designates the receiving and acceptance authority and defines the required acceptance criteria.' },
    ],
    related: ['data-center-deployment', 'observability-operations'],
    cta: 'Discuss QA and Turnover Needs',
  },
] as const satisfies readonly InfrastructureService[];
