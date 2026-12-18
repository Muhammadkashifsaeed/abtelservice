export const capabilities = [
  {
    number: '01',
    title: 'Data Center Deployment & Turn-Up',
    summary: 'Field coordination, rack and network readiness, equipment and cabling verification, and approved deployment and turn-up support.',
    href: '/services/data-center-deployment',
    icon: 'deployment',
    scene: 'deployment',
    technologies: ['Rack readiness', 'Turn-up support'],
    outcomes: ['Improved deployment readiness', 'Clear equipment and cabling verification', 'Traceable deployment records'],
    deliverables: ['Readiness checklists', 'Asset and port records', 'Deployment evidence', 'Issue logs', 'Turnover inputs'],
  },
  {
    number: '02',
    title: 'Network Infrastructure & Automation',
    summary: 'Network implementation support, configuration standards, repeatable provisioning and validation.',
    href: '/services/network-automation',
    icon: 'network',
    scene: 'network',
    technologies: ['Network standards', 'Repeatable provisioning'],
    outcomes: ['Consistent network deployment', 'Documented configuration standards', 'Controlled and verifiable changes'],
    deliverables: ['Network diagrams', 'Approved configuration templates', 'Change and rollback plans', 'Validation outputs'],
  },
  {
    number: '03',
    title: 'Infrastructure Automation & IaC',
    summary: 'Version-controlled infrastructure, reusable automation, repeatable environments and deployment pipelines.',
    href: '/services/infrastructure-automation',
    icon: 'automation',
    scene: 'automation',
    technologies: ['Version control', 'Deployment pipelines'],
    outcomes: ['Reduced manual processes', 'Improved deployment consistency', 'Better configuration traceability'],
    deliverables: ['Reviewed infrastructure code', 'Reusable modules', 'Runbooks', 'Validation tests'],
  },
  {
    number: '04',
    title: 'Cloud & Platform Engineering',
    summary: 'Hybrid environments, platform provisioning, CI/CD, containerized workloads and system integration.',
    href: '/services/platform-engineering',
    icon: 'platform',
    scene: 'platform',
    technologies: ['Cloud platforms', 'Containerized workloads'],
    outcomes: ['Repeatable platform environments', 'Controlled deployment workflows', 'Improved infrastructure integration'],
    deliverables: ['Architecture and environment plans', 'Pipeline configuration', 'Documented deployments', 'Security review inputs'],
  },
  {
    number: '05',
    title: 'Observability & Operations',
    summary: 'Monitoring, dashboards, operational runbooks, incident workflows and agreed support coverage.',
    href: '/services/observability-operations',
    icon: 'observability',
    scene: 'observability',
    technologies: ['Monitoring', 'Operational runbooks'],
    outcomes: ['Improved operational visibility', 'Clearer alert ownership', 'Better operational readiness'],
    deliverables: ['Monitoring inventory', 'Alert routing', 'Dashboards', 'Operational runbooks'],
  },
  {
    number: '06',
    title: 'Validation, QA & Turnover',
    summary: 'Inspection and test evidence, issue tracking, readiness reports, as-built documentation and handoff.',
    href: '/services/validation-turnover',
    icon: 'validation',
    scene: 'validation',
    technologies: ['Test evidence', 'As-built handoff'],
    outcomes: ['Traceable inspection results', 'Clear issue status', 'Structured operational handoff'],
    deliverables: ['Inspection checklists', 'Test-evidence register', 'Defect status', 'As-built inputs'],
  },
] as const;

export const audiences = [
  {
    number: '01',
    title: 'Data Center Owners & Operators',
    text: 'Coordinate deployment work, technical validation and operational handoff around site requirements.',
  },
  {
    number: '02',
    title: 'General Contractors & Infrastructure Primes',
    text: 'Support field coordination, readiness tracking and clear work package documentation.',
  },
  {
    number: '03',
    title: 'Systems Integrators & Network Engineering Teams',
    text: 'Connect implementation standards, repeatable configuration and validation evidence.',
  },
  {
    number: '04',
    title: 'Enterprise IT, Cloud & Platform Teams',
    text: 'Bring infrastructure workflows, automation and operational readiness into view.',
  },
] as const;

export const deliveryStages = [
  {
    title: 'Plan Coordination',
    sceneLabel: 'Plan',
    text: 'Align scope, stakeholders, readiness checks and deployment schedules before work begins.',
    deliverables: 'Readiness checklists · Deployment schedules',
  },
  {
    title: 'Deploy',
    text: 'Coordinate approved field activities and keep equipment, cabling and network records traceable.',
    deliverables: 'Asset and port records · Work package updates',
  },
  {
    title: 'Automate',
    text: 'Use agreed standards, version control and repeatable workflows to support consistent provisioning.',
    deliverables: 'Approved configurations · Change records',
  },
  {
    title: 'Validate',
    text: 'Capture agreed checks, test evidence and open issues against readiness criteria.',
    deliverables: 'Validation evidence · Issue and punch lists',
  },
  {
    title: 'Turn Over',
    text: 'Organize approved as-built information and operational handoff materials for receiving teams.',
    deliverables: 'Readiness reports · Handoff documentation',
  },
  {
    title: 'Operate',
    text: 'Support agreed operational workflows with clear ownership, runbooks and defined coverage.',
    deliverables: 'Runbooks · Agreed support coverage',
  },
] as const;

export const valuePillars = [
  'Field infrastructure understanding',
  'Software engineering and automation capability',
  'Clear technical documentation',
  'Repeatable delivery workflows',
  'Validation and operational readiness',
  'Defined responsibilities and accountability',
] as const;
