export type ServicePillar = {
  label: string;
  title: string;
  description: string;
  outputs: string[];
};

export type ServiceStage = {
  title: string;
  description: string;
  outputs: string[];
};

type ServiceExperience = {
  pillars: ServicePillar[];
  stages: ServiceStage[];
};

export const serviceExperience: Record<string, ServiceExperience> = {
  'web-development': {
    pillars: [
      { label: 'Architecture', title: 'A foundation your team can extend', description: 'Choose a structure that fits the product, the team maintaining it, and the systems it needs to connect to.', outputs: ['Route and component boundaries', 'Data model and API contracts', 'CMS and hosting recommendations'] },
      { label: 'Performance', title: 'Fast paths through real user journeys', description: 'Prioritize loading, rendering, and accessibility where they affect the customer journey and search experience.', outputs: ['Core Web Vitals review', 'Image, font, and bundle strategy', 'Accessible interaction patterns'] },
      { label: 'Scalability', title: 'Room for the next release', description: 'Keep future features manageable with reusable patterns, clear ownership, and a practical release workflow.', outputs: ['Reusable component library', 'Environment and deployment notes', 'Analytics and monitoring hooks'] },
    ],
    stages: [
      { title: 'Discovery & architecture', description: 'Agree users, workflows, constraints, and the technical shape before implementation begins.', outputs: ['Requirements brief and user flows', 'Technical architecture and integration map', 'Prioritized release scope'] },
      { title: 'Design & build', description: 'Turn reviewed journeys into responsive interfaces and working product increments.', outputs: ['Responsive prototypes and UI states', 'Application and API implementation', 'Reviewable milestone builds'] },
      { title: 'QA & hardening', description: 'Validate behavior across devices, browsers, accessibility needs, and failure states.', outputs: ['Cross-browser and device checks', 'Performance and accessibility findings', 'Resolved launch-blocking issues'] },
      { title: 'Launch & handoff', description: 'Ship with the access, documentation, and operating context your team needs next.', outputs: ['Production deployment checklist', 'Source, environment, and content handoff', 'Post-launch support recommendations'] },
    ],
  },
  'mobile-app-development': {
    pillars: [
      { label: 'Platform strategy', title: 'Choose the right iOS and Android path', description: 'Weigh native, cross-platform, and device-specific needs against the product roadmap and team ownership.', outputs: ['Platform and framework recommendation', 'OS and device support matrix', 'Store account and release requirements'] },
      { label: 'Core experience', title: 'Make key tasks work naturally on mobile', description: 'Design around touch, small screens, permissions, connectivity, and the moments users need most.', outputs: ['Prioritized mobile user journeys', 'Responsive screen and component specs', 'Loading, empty, and error states'] },
      { label: 'Offline & sync', title: 'Plan for interrupted connections', description: 'Define what remains available offline and how local changes safely reconcile with backend data.', outputs: ['Offline capability boundaries', 'Sync and conflict rules', 'Retry and recovery behavior'] },
    ],
    stages: [
      { title: 'Discovery & platform plan', description: 'Set the first release around user needs, platform requirements, and backend readiness.', outputs: ['App requirements and release scope', 'Native versus cross-platform recommendation', 'API, identity, and device dependency map'] },
      { title: 'Prototype & build', description: 'Validate the important journeys, then deliver app increments for review on real devices.', outputs: ['Interactive mobile prototype', 'iOS/Android implementation as scoped', 'Connected screens and app states'] },
      { title: 'Device QA & security', description: 'Exercise permissions, authentication, connectivity, and supported OS/device combinations.', outputs: ['Device and OS test matrix', 'Authentication and data handling review', 'Release candidate and defect log'] },
      { title: 'Store release & support', description: 'Prepare submission materials and transfer a repeatable build and release process.', outputs: ['Store listing and submission assets', 'Signing and release instructions', 'Maintenance and update plan'] },
    ],
  },
  'digital-marketing': {
    pillars: [
      { label: 'Acquisition', title: 'Reach people with a clear reason to act', description: 'Match search, paid, and content activity to audience intent, available budget, and a specific offer.', outputs: ['Channel and audience priorities', 'Search and campaign structure', 'Landing page and content briefs'] },
      { label: 'Conversion', title: 'Make the path from click to inquiry measurable', description: 'Find friction across landing pages, forms, and follow-up so campaign results can be interpreted.', outputs: ['Conversion journey review', 'Analytics event and form checks', 'Testable page improvement backlog'] },
      { label: 'Retention', title: 'Build useful follow-up into the customer journey', description: 'Connect lifecycle messaging and CRM signals to the relationship after the first conversion.', outputs: ['Lifecycle and audience segments', 'Email/CRM workflow recommendations', 'Repeat engagement measurement plan'] },
    ],
    stages: [
      { title: 'Audit & baseline', description: 'Review the offer, audience, channel history, website, and measurement quality.', outputs: ['Channel and technical audit', 'Analytics and conversion baseline', 'Known gaps and priority opportunities'] },
      { title: 'Strategy & setup', description: 'Select realistic channel priorities and define how progress will be measured.', outputs: ['Campaign and content roadmap', 'Audience, keyword, and landing page plan', 'Tracking and reporting specification'] },
      { title: 'Launch & learn', description: 'Launch approved campaigns and content, then inspect the quality of incoming signals.', outputs: ['Configured campaigns and creative briefs', 'Validated conversion events', 'Experiment log and quality checks'] },
      { title: 'Review & optimize', description: 'Use observed data and business context to decide what to adjust next.', outputs: ['Performance review with caveats', 'Budget and channel recommendations', 'Prioritized next-cycle actions'] },
    ],
  },
  'e-commerce-solutions': {
    pillars: [
      { label: 'Acquisition', title: 'Help shoppers find the right products', description: 'Structure collections, search, and campaign landing pages around how customers browse your catalog.', outputs: ['Collection and navigation plan', 'Product discovery and filter requirements', 'Campaign landing page templates'] },
      { label: 'Conversion', title: 'Reduce uncertainty through checkout', description: 'Make product details, delivery expectations, payment options, and checkout states clear on mobile and desktop.', outputs: ['Product page and cart review', 'Payment and shipping configuration', 'Checkout and analytics QA plan'] },
      { label: 'Retention', title: 'Connect the order to the next visit', description: 'Coordinate post-purchase communication and customer data with the tools your commerce team operates.', outputs: ['Order communication workflow map', 'CRM and email integration requirements', 'Repeat purchase measurement events'] },
    ],
    stages: [
      { title: 'Catalog & operations', description: 'Map products, variants, fulfillment rules, markets, and the systems around the store.', outputs: ['Catalog and migration inventory', 'Payment, tax, and shipping requirements', 'Platform and app dependency plan'] },
      { title: 'Storefront & integrations', description: 'Build the shopping experience and connect the approved commerce workflows.', outputs: ['Shopify theme and page templates', 'Product/content migration as scoped', 'Payment, shipping, and analytics setup'] },
      { title: 'Purchase-flow QA', description: 'Test product variants, cart, checkout, notifications, and operational edge cases.', outputs: ['End-to-end test orders', 'Mobile and browser QA findings', 'Redirect and data validation checklist'] },
      { title: 'Launch & operations', description: 'Prepare the team to manage products, orders, and the connected services after launch.', outputs: ['Launch and rollback checklist', 'Admin and fulfillment handoff', 'Integration ownership notes'] },
    ],
  },
  'ui-ux-design': {
    pillars: [
      { label: 'Research', title: 'Understand the task before drawing screens', description: 'Bring stakeholder context, user needs, and product constraints into a shared view of the problem.', outputs: ['Stakeholder and user questions', 'Journey and task maps', 'Research synthesis and design risks'] },
      { label: 'Design system', title: 'Create patterns that stay consistent', description: 'Define reusable interface rules and components that support accessibility and future product work.', outputs: ['Typography, color, and spacing tokens', 'Component library and interaction states', 'Accessibility and responsive rules'] },
      { label: 'Prototyping', title: 'Resolve flow questions before engineering', description: 'Make high-priority journeys clickable so teams can review content, behavior, and edge states early.', outputs: ['Wireframes and flow maps', 'High-fidelity interactive prototype', 'Annotated developer handoff'] },
    ],
    stages: [
      { title: 'Research & alignment', description: 'Agree the product problem, audience, constraints, and the decisions design needs to support.', outputs: ['Product and stakeholder brief', 'User journeys and task priorities', 'Research questions and assumptions'] },
      { title: 'Structure & visual design', description: 'Set the information hierarchy and develop responsive screens against real content.', outputs: ['Information architecture and wireframes', 'Responsive high-fidelity screens', 'Reusable visual and interaction patterns'] },
      { title: 'Prototype & validate', description: 'Connect the key flows and gather feedback before the design is handed to engineering.', outputs: ['Clickable prototype and scenarios', 'Usability review notes', 'Revisions to priority journeys'] },
      { title: 'System & handoff', description: 'Package the design decisions so implementation can be consistent and reviewable.', outputs: ['Component library and design tokens', 'States, specifications, and assets', 'Design QA and engineering handoff'] },
    ],
  },
  'api-integrations': {
    pillars: [
      { label: 'Architecture', title: 'Make system boundaries explicit', description: 'Decide which system owns each record and how requests, events, or scheduled syncs should move.', outputs: ['System and data-flow diagram', 'API contract and ownership map', 'Authentication and environment plan'] },
      { label: 'Data integrity', title: 'Protect records through retries and change', description: 'Design validation, idempotency, and reconciliation around the behavior of the connected services.', outputs: ['Field mapping and validation rules', 'Idempotency and duplicate handling', 'Conflict and reconciliation strategy'] },
      { label: 'Operations', title: 'Make failures visible and recoverable', description: 'Plan for rate limits, timeouts, retries, and useful diagnostics so the integration can be supported.', outputs: ['Retry and dead-letter behavior', 'Logs, alerts, and runbook notes', 'Rate-limit and recovery guidance'] },
    ],
    stages: [
      { title: 'Discovery & access', description: 'Confirm systems, data owners, API capabilities, credentials, and operational constraints.', outputs: ['System and endpoint inventory', 'Access and security requirements', 'Confirmed assumptions and risks'] },
      { title: 'Contracts & design', description: 'Agree the sync direction, payloads, validation, and behavior when dependencies fail.', outputs: ['Data-flow and sequence diagrams', 'Field mapping and API contracts', 'Retry, idempotency, and error design'] },
      { title: 'Build & verification', description: 'Implement the connector and exercise normal, boundary, and failure scenarios.', outputs: ['Connector, webhook, or middleware code', 'Integration and failure-path tests', 'Rate-limit and payload validation'] },
      { title: 'Deploy & operate', description: 'Release with monitoring and enough documentation for the team to investigate issues.', outputs: ['Environment and deployment notes', 'Logs, alert guidance, and runbook', 'Ownership and maintenance handoff'] },
    ],
  },
};
