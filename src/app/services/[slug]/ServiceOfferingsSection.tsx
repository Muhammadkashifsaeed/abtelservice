'use client';

import { motion, useReducedMotion } from 'motion/react';
import {
  Accessibility, Activity, AppWindow, BookOpenCheck, Boxes, ChartNoAxesCombined, Code2, CodeXml,
  CreditCard, FileCode2, FileText, Gauge, Globe, Handshake, LayoutDashboard, Layers3, ListFilter,
  MailCheck, MonitorSmartphone, Network, Package, PackageCheck, Palette, PanelsTopLeft, PencilRuler,
  PlugZap, ReceiptText, Rocket, Route, ShieldCheck, ShoppingBag, ShoppingCart, Smartphone, Star,
  Store, Target, TestTubeDiagonal, TrendingUp, UsersRound, Watch, Webhook, Workflow,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type IconName = 'prototype' | 'design' | 'custom' | 'native-crossplatform' | 'ios-android' | 'hybrid' | 'pwa' | 'wearable' | 'lifecycle' | 'ux-responsive' | 'website' | 'web-app' | 'spa-pwa' | 'fullstack' | 'api' | 'cms' | 'commerce' | 'optimization' | 'strategy' | 'microservices' | 'rest' | 'soap' | 'security' | 'gateway' | 'integration' | 'realtime' | 'documentation' | 'monitoring' | 'platform' | 'products' | 'storefront' | 'shop-app' | 'cart' | 'orders' | 'crm' | 'analytics' | 'automation' | 'marketplace' | 'market-site' | 'vendor-management' | 'filter' | 'reviews' | 'payment' | 'escrow' | 'transactions' | 'user-centered' | 'design-strategy' | 'collaboration' | 'design-system' | 'adaptive-design' | 'visual-design' | 'accessibility' | 'usability-testing';
type ServiceOffering = { title: string; description: string; icon: IconName };

const mobileServices: ServiceOffering[] = [
  { title: 'App Prototyping & Concept Development', description: 'Clickable concepts to validate key journeys and product assumptions before full implementation.', icon: 'prototype' },
  { title: 'Mobile App UI/UX Design', description: 'User flows, accessible components, interaction states, and interface prototypes tested against real tasks.', icon: 'design' },
  { title: 'Custom Mobile App Development', description: 'A mobile product scoped around your customers, teams, business rules, and existing systems.', icon: 'custom' },
  { title: 'Native & Cross-Platform App Development', description: 'Swift or Kotlin implementation for platform-specific performance and deeper device capabilities, or a shared codebase for iOS and Android when your product needs and delivery plan suit that approach.', icon: 'native-crossplatform' },
  { title: 'iOS & Android App Development', description: 'iPhone and iPad apps shaped for Apple platform conventions, privacy expectations, and App Store release, alongside Android apps designed for a broad device range, adaptive screens, and Play Store requirements.', icon: 'ios-android' },
  { title: 'Hybrid App Development', description: 'Web-powered mobile apps packaged for app stores, with native plugins for device-specific workflows.', icon: 'hybrid' },
  { title: 'Progressive Web App (PWA) Development', description: 'Installable browser apps with responsive navigation, caching, and offline behavior where it fits.', icon: 'pwa' },
  { title: 'Wearable App Development', description: 'Companion experiences for watch alerts, quick actions, and connected workflows.', icon: 'wearable' },
  { title: 'App Store Optimization & Support', description: 'Store listing structure, metadata, screenshots, and release testing tailored to your target audience, followed by OS compatibility updates, crash triage, dependency updates, and planned releases after launch.', icon: 'lifecycle' },
];

const webServices: ServiceOffering[] = [
  { title: 'UI/UX & Responsive Web Design', description: 'User flows, wireframes, interface systems, and prototypes grounded in real customer tasks, with layouts and interactions that adapt across desktop, tablet, and touch-first screen sizes.', icon: 'ux-responsive' },
  { title: 'Custom Website Development', description: 'A site architecture and component system shaped around your content, business rules, and customer journeys.', icon: 'website' },
  { title: 'Web Application Development', description: 'Secure web software for account-based workflows, dashboards, forms, and operational tools.', icon: 'web-app' },
  { title: 'SPA & Progressive Web App Development', description: 'Interactive browser applications with client-side navigation and state managed around user workflows, plus installable web experiences with caching and offline behavior where the use case calls for it.', icon: 'spa-pwa' },
  { title: 'Front-End, Back-End & Full-Stack Development', description: 'Accessible, reusable interface components with clear loading, validation, and error states; application logic, data models, authentication, and server-side integrations; and end-to-end implementation across the browser experience, application services, and data layer.', icon: 'fullstack' },
  { title: 'API Development & Integration', description: 'Documented endpoints and dependable connections between your website and business systems.', icon: 'api' },
  { title: 'CMS Development', description: 'Structured content models, editor roles, preview workflows, and publishing tools for your team.', icon: 'cms' },
  { title: 'E-commerce Solutions', description: 'Product catalogs, storefronts, checkout flows, and order integrations built around your sales process.', icon: 'commerce' },
  { title: 'Hosting, Performance & Search Optimization', description: 'Deployment setup, environment configuration, routine updates, backups, and issue monitoring. Improve image and script loading, caching, rendering, and Core Web Vitals, while strengthening technical SEO, metadata, structured content, and indexing.', icon: 'optimization' },
];

const apiServices: ServiceOffering[] = [
  { title: 'API Consulting & Strategy', description: 'Set API boundaries, ownership, integration patterns, security needs, and a practical delivery roadmap.', icon: 'strategy' },
  { title: 'Microservices Architecture Implementation', description: 'Define service boundaries and contracts, with synchronous or event-based communication where suitable.', icon: 'microservices' },
  { title: 'Custom & RESTful API Development', description: 'Purpose-built endpoints with clear request contracts, validation, authentication, and error handling, using resource-oriented HTTP interfaces with consistent methods, pagination, and response formats.', icon: 'rest' },
  { title: 'SOAP API Development', description: 'Build or connect XML-based SOAP services with WSDL contracts and explicit fault handling.', icon: 'soap' },
  { title: 'API Security & Authentication', description: 'Apply OAuth flows, scoped access, token handling, key rotation, and request protections.', icon: 'security' },
  { title: 'API Gateway Implementation', description: 'Centralize routing, authentication policies, quotas, and upstream service configuration.', icon: 'gateway' },
  { title: 'Third-Party, Real-Time & Payment Integrations', description: 'Connect CRM, ERP, commerce, analytics, and other vendor systems to existing workflows. Use webhooks, WebSockets, or server-sent events for live updates; integrate payment providers with secure tokenization and verified callbacks; and connect approved social and mapping APIs for sign-in, insights, geocoding, and route workflows.', icon: 'integration' },
  { title: 'API Documentation & Testing', description: 'Create OpenAPI references, contract checks, integration tests, and repeatable regression coverage.', icon: 'documentation' },
  { title: 'API Monitoring & Lifecycle Management', description: 'Track service health, latency, errors, and usage with actionable logs and alerting. Plan compatible changes, deprecation windows, migration guidance, and release ownership.', icon: 'monitoring' },
];

const ecommerceServices: ServiceOffering[] = [
  { title: 'E-commerce Platform Integration', description: 'Connect Shopify, WooCommerce, or other commerce platforms with your existing business systems.', icon: 'platform' },
  { title: 'Product & Inventory Management', description: 'Manage product details, variants, categories, media, and publishing across your catalog while keeping stock levels and availability aligned across storefronts, locations, and sales channels.', icon: 'products' },
  { title: 'Custom E-commerce Website Development', description: 'Build a storefront around your catalog, buyer journeys, checkout rules, and business workflows.', icon: 'storefront' },
  { title: 'E-commerce Mobile App Development', description: 'Give repeat customers a mobile storefront with account, product, cart, and order experiences.', icon: 'shop-app' },
  { title: 'Cart, Checkout & Payment Integration', description: 'Create cart and checkout flows with clear pricing, shipping, tax, and validation states, and configure payment providers, secure tokenized transactions, and verified payment callbacks.', icon: 'cart' },
  { title: 'Order Management Systems', description: 'Coordinate order status, fulfillment steps, returns, and customer notifications from one workflow.', icon: 'orders' },
  { title: 'CRM Integration', description: 'Sync customer profiles, consent, purchase history, and support context with your CRM.', icon: 'crm' },
  { title: 'Analytics, SEO & Marketing Automation', description: 'Bring sales, product, and checkout events into useful reports; improve product and category discoverability with technical SEO and structured data; and set up lifecycle campaigns around sign-up, cart, order, and retention events.', icon: 'analytics' },
];

const marketplaceServices: ServiceOffering[] = [
  { title: 'Marketplace Platform & Custom Development', description: 'Plan buyer, seller, and operator workflows around your marketplace model and rules, then build features and service boundaries around your category, audience, and transaction model.', icon: 'marketplace' },
  { title: 'Marketplace Website & Multi-Vendor Solutions', description: 'Create accessible pages for discovery, product detail, seller profiles, and checkout, with separate storefronts, listings, fulfillment, and payout workflows for multiple sellers.', icon: 'market-site' },
  { title: 'Vendor & Catalog Management', description: 'Handle seller onboarding, verification, catalog approvals, permissions, and account support. Organize listings, product attributes, media, categories, and review states.', icon: 'vendor-management' },
  { title: 'Search & Filtering Capabilities', description: 'Help users narrow marketplace listings by category, attributes, availability, location, or price.', icon: 'filter' },
  { title: 'Review & Rating Systems', description: 'Collect and display buyer feedback with moderation, reporting, and verified-purchase rules.', icon: 'reviews' },
  { title: 'Payment Gateway Integration', description: 'Connect payment providers and coordinate transaction states, refunds, and seller payouts.', icon: 'payment' },
  { title: 'Escrow Services Integration', description: 'Connect supported escrow workflows for holding and releasing funds against agreed transaction events.', icon: 'escrow' },
  { title: 'Order & Transaction Management', description: 'Track order lifecycles, fulfillment, disputes, refunds, and transaction records across sellers.', icon: 'transactions' },
  { title: 'Analytics & Reporting Tools', description: 'Review marketplace activity across listings, orders, seller performance, and buyer behavior.', icon: 'analytics' },
];

const designServices: ServiceOffering[] = [
  { title: 'User-Centric Approach', description: 'Ground decisions in user goals, research findings, real workflows, and the needs of your product.', icon: 'user-centered' },
  { title: 'Strategic Design Process', description: 'Connect discovery, journey mapping, information architecture, and prototypes to product priorities.', icon: 'design-strategy' },
  { title: 'Collaborative Partnership', description: 'Work through shared reviews and clear handoffs with product owners, engineers, and stakeholders.', icon: 'collaboration' },
  { title: 'Design System & Consistency', description: 'Create reusable patterns, design tokens, and usage guidance that keep product interfaces aligned.', icon: 'design-system' },
  { title: 'Responsive & Adaptive Design', description: 'Design layouts and controls that remain clear across screen sizes, input methods, and contexts.', icon: 'adaptive-design' },
  { title: 'Visual Excellence', description: 'Use considered typography, color, hierarchy, and interaction detail to create a coherent interface.', icon: 'visual-design' },
  { title: 'Accessibility & Inclusivity', description: 'Account for keyboard use, screen readers, contrast, readable content, and diverse user needs.', icon: 'accessibility' },
  { title: 'Iterative Testing & Refinement', description: 'Test prototypes and interface changes with users, then refine flows based on observed friction.', icon: 'usability-testing' },
  { title: 'Continuous Support & Optimization', description: 'Revisit journeys after launch and prioritize improvements from usability feedback and product evidence.', icon: 'optimization' },
];

const offeringTags: Record<string, string[]> = {
  'App Prototyping & Concept Development': ['User flows', 'Clickable prototype'],
  'Mobile App UI/UX Design': ['UI/UX', 'Accessible UI', 'Interaction states'],
  'Custom Mobile App Development': ['React Native', 'Flutter', 'API integration'],
  'Native & Cross-Platform App Development': ['Swift', 'Kotlin', 'Flutter'],
  'iOS & Android App Development': ['iOS', 'Android', 'App Store', 'Play Store'],
  'Hybrid App Development': ['Hybrid app', 'Native plugins'],
  'Progressive Web App (PWA) Development': ['PWA', 'Offline support', 'Responsive'],
  'Wearable App Development': ['Watch alerts', 'Quick actions', 'Connected flows'],
  'App Store Optimization & Support': ['App Store', 'Release testing', 'Maintenance'],
  'UI/UX & Responsive Web Design': ['Responsive UI', 'Wireframes', 'Accessible design'],
  'Custom Website Development': ['Next.js', 'React', 'Tailwind CSS'],
  'Web Application Development': ['React', 'TypeScript', 'Node.js'],
  'SPA & Progressive Web App Development': ['Client routing', 'PWA', 'Offline support'],
  'Front-End, Back-End & Full-Stack Development': ['React', 'Node.js', 'TypeScript'],
  'API Development & Integration': ['REST APIs', 'Node.js', 'TypeScript'],
  'CMS Development': ['Content models', 'Editor roles', 'Publishing'],
  'E-commerce Solutions': ['Storefront', 'Checkout', 'Order integrations'],
  'Hosting, Performance & Search Optimization': ['Core Web Vitals', 'Technical SEO', 'Monitoring'],
  'API Consulting & Strategy': ['Architecture', 'Ownership', 'Delivery roadmap'],
  'Microservices Architecture Implementation': ['Service boundaries', 'API contracts', 'Event-based'],
  'Custom & RESTful API Development': ['REST APIs', 'TypeScript', 'Node.js'],
  'SOAP API Development': ['SOAP', 'XML', 'WSDL'],
  'API Security & Authentication': ['OAuth', 'Token handling', 'Key rotation'],
  'API Gateway Implementation': ['Routing', 'Authentication', 'Quotas'],
  'Third-Party, Real-Time & Payment Integrations': ['Webhooks', 'WebSockets', 'Payments', 'Maps'],
  'API Documentation & Testing': ['OpenAPI', 'Contract checks', 'Regression tests'],
  'API Monitoring & Lifecycle Management': ['Monitoring', 'Versioning', 'Alerting'],
  'E-commerce Platform Integration': ['Shopify', 'WooCommerce', 'Integrations'],
  'Product & Inventory Management': ['Product catalog', 'Inventory', 'Multi-channel'],
  'Custom E-commerce Website Development': ['Shopify', 'Liquid', 'React'],
  'E-commerce Mobile App Development': ['React Native', 'Flutter', 'iOS', 'Android'],
  'Cart, Checkout & Payment Integration': ['Stripe', 'Checkout', 'Payment tokens'],
  'Order Management Systems': ['Fulfillment', 'Returns', 'Notifications'],
  'CRM Integration': ['CRM', 'Customer profiles', 'Consent'],
  'Analytics, SEO & Marketing Automation': ['Analytics', 'Technical SEO', 'Lifecycle campaigns'],
  'Marketplace Platform & Custom Development': ['Buyer journeys', 'Seller workflows', 'Platform rules'],
  'Marketplace Website & Multi-Vendor Solutions': ['Discovery', 'Seller storefronts', 'Checkout'],
  'Vendor & Catalog Management': ['Onboarding', 'Catalog', 'Permissions'],
  'Search & Filtering Capabilities': ['Search', 'Filters', 'Availability'],
  'Review & Rating Systems': ['Reviews', 'Moderation', 'Verified purchases'],
  'Payment Gateway Integration': ['Payments', 'Payouts', 'Refunds'],
  'Escrow Services Integration': ['Escrow', 'Fund release', 'Transactions'],
  'Order & Transaction Management': ['Orders', 'Fulfillment', 'Disputes'],
  'Analytics & Reporting Tools': ['Seller metrics', 'Buyer behavior', 'Reporting'],
  'User-Centric Approach': ['Research', 'User goals', 'Workflows'],
  'Strategic Design Process': ['Journey maps', 'Information architecture', 'Prototypes'],
  'Collaborative Partnership': ['Stakeholder reviews', 'Shared reviews', 'Engineering handoff'],
  'Design System & Consistency': ['Figma', 'Components', 'Design tokens'],
  'Responsive & Adaptive Design': ['Responsive UI', 'Adaptive layouts', 'Touch interactions'],
  'Visual Excellence': ['Typography', 'Color systems', 'Visual hierarchy'],
  'Accessibility & Inclusivity': ['WCAG', 'Keyboard', 'Screen readers'],
  'Iterative Testing & Refinement': ['Prototypes', 'Usability testing', 'Iteration'],
  'Continuous Support & Optimization': ['Feedback', 'Journey review', 'Optimization'],
};

const offeringIcons: Record<IconName, LucideIcon> = {
  prototype: PencilRuler,
  design: PanelsTopLeft,
  custom: Smartphone,
  'native-crossplatform': CodeXml,
  'ios-android': MonitorSmartphone,
  hybrid: Boxes,
  pwa: AppWindow,
  wearable: Watch,
  lifecycle: Rocket,
  'ux-responsive': PanelsTopLeft,
  website: Globe,
  'web-app': LayoutDashboard,
  'spa-pwa': Workflow,
  fullstack: Code2,
  api: PlugZap,
  cms: FileText,
  commerce: ShoppingBag,
  optimization: Gauge,
  strategy: Network,
  microservices: Boxes,
  rest: CodeXml,
  soap: FileCode2,
  security: ShieldCheck,
  gateway: Route,
  integration: PlugZap,
  realtime: Webhook,
  documentation: BookOpenCheck,
  monitoring: Activity,
  platform: Store,
  products: Package,
  storefront: ShoppingBag,
  'shop-app': Smartphone,
  cart: ShoppingCart,
  orders: PackageCheck,
  crm: UsersRound,
  analytics: ChartNoAxesCombined,
  automation: MailCheck,
  marketplace: Store,
  'market-site': PanelsTopLeft,
  'vendor-management': UsersRound,
  filter: ListFilter,
  reviews: Star,
  payment: CreditCard,
  escrow: ShieldCheck,
  transactions: ReceiptText,
  'user-centered': UsersRound,
  'design-strategy': Target,
  collaboration: Handshake,
  'design-system': Layers3,
  'adaptive-design': MonitorSmartphone,
  'visual-design': Palette,
  accessibility: Accessibility,
  'usability-testing': TestTubeDiagonal,
};

export function ServiceOfferingIcon({ name }: { name: IconName }) {
  const Icon = offeringIcons[name];
  return <Icon size={30} strokeWidth={1.7} aria-hidden="true" focusable="false" />;
}
function ServiceOfferingGrid({ id, heading, description, services }: { id: string; heading: string; description: string; services: ServiceOffering[] }) {
  const reduceMotion = useReducedMotion();
  const visibleServices = services.slice(0, 9);
  return <section className="service-offerings" data-theme="light" aria-labelledby={id}>
    <header className="service-offerings-heading">
      <h2 id={id}>{heading.split('|').map((line, index) => <span key={`${id}-${index}`}>{line}</span>)}</h2>
      <p>{description}</p>
    </header>
    <div className="service-offerings-grid">
      {visibleServices.map((service, index) => <motion.article
        className="service-offering-card"
        key={service.title}
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.48, delay: reduceMotion ? 0 : (index % 3) * 0.07, ease: [0.2, 0.7, 0.1, 1] }}
      >
        <span className="service-offering-icon"><ServiceOfferingIcon name={service.icon} /></span>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <ul className="service-offering-tags" aria-label={`${service.title} technologies and features`}>
          {(offeringTags[service.title] ?? []).map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      </motion.article>)}
    </div>
  </section>;
}

export function MobileServicesSection() {
  return <ServiceOfferingGrid id="mobile-services-title" heading="From product idea|to app store and beyond." description="Choose the platform and support that fit your product, users, and release plan." services={mobileServices} />;
}

export function WebServicesSection() {
  return <ServiceOfferingGrid id="web-services-title" heading="Websites and applications|built for real workflows." description="From the first interface to deployment and ongoing optimization, choose the design and engineering support your site needs." services={webServices} />;
}

export function ApiServicesSection() {
  return <ServiceOfferingGrid id="api-services-title" heading="Connect systems|with dependable APIs." description="Design, secure, document, and operate the interfaces that let your products and business systems work together." services={apiServices} />;
}

export function EcommerceServicesSection() {
  return <ServiceOfferingGrid id="ecommerce-services-title" heading="Commerce experiences|from product to repeat order." description="Build the storefront, operations, integrations, and customer journeys that support how you sell." services={ecommerceServices} />;
}

export function MarketplaceServicesSection() {
  return <ServiceOfferingGrid id="marketplace-services-title" heading="Build a marketplace|around its buyers and sellers." description="Bring vendor operations, product discovery, transactions, and reporting into one coherent platform." services={marketplaceServices} />;
}

export function DesignServicesSection() {
  return <ServiceOfferingGrid id="design-services-title" heading="Design digital products|around the people using them." description="Turn user needs and product priorities into clear, accessible interfaces that teams can build and improve." services={designServices} />;
}
