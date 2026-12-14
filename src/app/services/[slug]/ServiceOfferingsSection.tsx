'use client';

import { motion, useReducedMotion } from 'motion/react';

export type IconName = 'custom' | 'ios' | 'android' | 'cross-platform' | 'native' | 'hybrid' | 'pwa' | 'design' | 'prototype' | 'support' | 'aso' | 'wearable' | 'website' | 'web-app' | 'commerce' | 'cms' | 'responsive' | 'ux' | 'frontend' | 'backend' | 'fullstack' | 'api' | 'spa' | 'hosting' | 'seo' | 'performance' | 'api-build' | 'integration' | 'rest' | 'soap' | 'strategy' | 'security' | 'gateway' | 'monitoring' | 'microservices' | 'documentation' | 'realtime' | 'versioning' | 'payment' | 'social' | 'geolocation' | 'storefront' | 'platform' | 'cart' | 'shop-app' | 'products' | 'inventory' | 'orders' | 'crm' | 'analytics' | 'shop-seo' | 'automation' | 'marketplace' | 'vendors' | 'market-custom' | 'market-site' | 'vendor-management' | 'market-payment' | 'escrow' | 'reviews' | 'filter' | 'catalog' | 'transactions' | 'user-centered' | 'design-strategy' | 'visual-design' | 'adaptive-design' | 'accessibility' | 'usability-testing' | 'design-system' | 'collaboration' | 'optimization';
type ServiceOffering = { title: string; description: string; icon: IconName };

const mobileServices: ServiceOffering[] = [
  { title: 'App Prototyping & Concept Development', description: 'Clickable concepts to validate key journeys and product assumptions before full implementation.', icon: 'prototype' },
  { title: 'Mobile App UI/UX Design', description: 'User flows, accessible components, interaction states, and interface prototypes tested against real tasks.', icon: 'design' },
  { title: 'Custom Mobile App Development', description: 'A mobile product scoped around your customers, teams, business rules, and existing systems.', icon: 'custom' },
  { title: 'Native App Development', description: 'Swift or Kotlin implementation for platform-specific performance and deeper device capabilities.', icon: 'native' },
  { title: 'iOS App Development', description: 'iPhone and iPad apps shaped for Apple platform conventions, privacy expectations, and App Store release.', icon: 'ios' },
  { title: 'Android App Development', description: 'Android apps designed for a broad device range, adaptive screens, and Play Store requirements.', icon: 'android' },
  { title: 'Cross-Platform App Development', description: 'A shared codebase for iOS and Android when your product needs and delivery plan suit that approach.', icon: 'cross-platform' },
  { title: 'Hybrid App Development', description: 'Web-powered mobile apps packaged for app stores, with native plugins for device-specific workflows.', icon: 'hybrid' },
  { title: 'Progressive Web App (PWA) Development', description: 'Installable browser apps with responsive navigation, caching, and offline behavior where it fits.', icon: 'pwa' },
  { title: 'Wearable App Development', description: 'Companion experiences for watch alerts, quick actions, and connected workflows.', icon: 'wearable' },
  { title: 'App Store Optimization', description: 'Store listing structure, metadata, screenshots, and release testing tailored to your target audience.', icon: 'aso' },
  { title: 'App Maintenance & Support', description: 'OS compatibility updates, crash triage, dependency updates, and planned releases after launch.', icon: 'support' },
];

const webServices: ServiceOffering[] = [
  { title: 'UI/UX Design', description: 'User flows, wireframes, interface systems, and prototypes grounded in real customer tasks.', icon: 'ux' },
  { title: 'Responsive Web Design', description: 'Layouts and interactions that adapt across desktop, tablet, and touch-first screen sizes.', icon: 'responsive' },
  { title: 'Custom Website Development', description: 'A site architecture and component system shaped around your content, business rules, and customer journeys.', icon: 'website' },
  { title: 'Web Application Development', description: 'Secure web software for account-based workflows, dashboards, forms, and operational tools.', icon: 'web-app' },
  { title: 'Single-Page Application (SPA) Development', description: 'Interactive browser applications with client-side navigation and state managed around user workflows.', icon: 'spa' },
  { title: 'Progressive Web App (PWA) Development', description: 'Installable web experiences with caching and offline behavior where the use case calls for it.', icon: 'pwa' },
  { title: 'Front-End Development', description: 'Accessible, reusable interface components with clear loading, validation, and error states.', icon: 'frontend' },
  { title: 'Back-End Development', description: 'Application logic, data models, authentication, and server-side integrations for your product.', icon: 'backend' },
  { title: 'Full-Stack Development', description: 'End-to-end implementation across the browser experience, application services, and data layer.', icon: 'fullstack' },
  { title: 'API Development & Integration', description: 'Documented endpoints and dependable connections between your website and business systems.', icon: 'api' },
  { title: 'CMS Development', description: 'Structured content models, editor roles, preview workflows, and publishing tools for your team.', icon: 'cms' },
  { title: 'E-commerce Solutions', description: 'Product catalogs, storefronts, checkout flows, and order integrations built around your sales process.', icon: 'commerce' },
  { title: 'Web Hosting & Maintenance', description: 'Deployment setup, environment configuration, routine updates, backups, and issue monitoring.', icon: 'hosting' },
  { title: 'Website Performance Optimization', description: 'Image and script tuning, caching, rendering improvements, and Core Web Vitals review.', icon: 'performance' },
  { title: 'Search Engine Optimization', description: 'Technical foundations, metadata, structured content, and indexing checks for discoverability.', icon: 'seo' },
];

const apiServices: ServiceOffering[] = [
  { title: 'API Consulting & Strategy', description: 'Set API boundaries, ownership, integration patterns, security needs, and a practical delivery roadmap.', icon: 'strategy' },
  { title: 'Microservices Architecture Implementation', description: 'Define service boundaries and contracts, with synchronous or event-based communication where suitable.', icon: 'microservices' },
  { title: 'Custom API Development', description: 'Purpose-built endpoints with clear request contracts, validation, authentication, and error handling.', icon: 'api-build' },
  { title: 'RESTful API Development', description: 'Resource-oriented HTTP interfaces with consistent methods, pagination, and response formats.', icon: 'rest' },
  { title: 'SOAP API Development', description: 'Build or connect XML-based SOAP services with WSDL contracts and explicit fault handling.', icon: 'soap' },
  { title: 'API Security & Authentication', description: 'Apply OAuth flows, scoped access, token handling, key rotation, and request protections.', icon: 'security' },
  { title: 'API Gateway Implementation', description: 'Centralize routing, authentication policies, quotas, and upstream service configuration.', icon: 'gateway' },
  { title: 'Third-Party API Integration', description: 'Connect CRM, ERP, commerce, analytics, and other vendor systems to your existing workflows.', icon: 'integration' },
  { title: 'Real-Time API Integration', description: 'Use webhooks, WebSockets, or server-sent events for updates that need to arrive as they happen.', icon: 'realtime' },
  { title: 'Payment Gateway Integration', description: 'Connect payment providers with secure tokenization, verified callbacks, and order-state handling.', icon: 'payment' },
  { title: 'Social Media API Integration', description: 'Integrate approved social platform APIs for sign-in, publishing, or account insights.', icon: 'social' },
  { title: 'Geolocation & Mapping API Integration', description: 'Add maps, address lookup, geocoding, and route workflows with clear location-permission handling.', icon: 'geolocation' },
  { title: 'API Documentation & Testing', description: 'Create OpenAPI references, contract checks, integration tests, and repeatable regression coverage.', icon: 'documentation' },
  { title: 'API Management & Monitoring', description: 'Track service health, latency, errors, and usage with actionable logs and alerting.', icon: 'monitoring' },
  { title: 'API Versioning & Lifecycle Management', description: 'Plan compatible changes, deprecation windows, migration guidance, and release ownership.', icon: 'versioning' },
];

const ecommerceServices: ServiceOffering[] = [
  { title: 'E-commerce Platform Integration', description: 'Connect Shopify, WooCommerce, or other commerce platforms with your existing business systems.', icon: 'platform' },
  { title: 'Product Management Systems', description: 'Manage product details, variants, categories, media, and publishing across your catalog.', icon: 'products' },
  { title: 'Custom E-commerce Website Development', description: 'Build a storefront around your catalog, buyer journeys, checkout rules, and business workflows.', icon: 'storefront' },
  { title: 'E-commerce Mobile App Development', description: 'Give repeat customers a mobile storefront with account, product, cart, and order experiences.', icon: 'shop-app' },
  { title: 'Shopping Cart Development', description: 'Create cart and checkout flows with clear pricing, shipping, tax, and validation states.', icon: 'cart' },
  { title: 'Payment Gateway Integration', description: 'Configure payment providers, secure tokenized transactions, and verified payment callbacks.', icon: 'payment' },
  { title: 'Inventory Management Solutions', description: 'Keep stock levels and availability aligned across storefronts, locations, and sales channels.', icon: 'inventory' },
  { title: 'Order Management Systems', description: 'Coordinate order status, fulfillment steps, returns, and customer notifications from one workflow.', icon: 'orders' },
  { title: 'CRM Integration', description: 'Sync customer profiles, consent, purchase history, and support context with your CRM.', icon: 'crm' },
  { title: 'E-commerce Analytics & Reporting', description: 'Bring sales, product, and checkout events into reports your team can use to make decisions.', icon: 'analytics' },
  { title: 'SEO for E-commerce', description: 'Improve product and category discoverability with technical SEO, metadata, and structured data.', icon: 'shop-seo' },
  { title: 'E-commerce Marketing & Automation', description: 'Set up lifecycle campaigns and triggered messages around sign-up, cart, order, and retention events.', icon: 'automation' },
];

const marketplaceServices: ServiceOffering[] = [
  { title: 'Marketplace Platform Development', description: 'Plan buyer, seller, and operator workflows around your marketplace model and operating rules.', icon: 'marketplace' },
  { title: 'Custom Digital Marketplace Development', description: 'Build marketplace features and service boundaries around your category, audience, and transaction model.', icon: 'market-custom' },
  { title: 'Marketplace Website Design & Development', description: 'Create accessible marketplace pages for discovery, product detail, seller profiles, and checkout.', icon: 'market-site' },
  { title: 'Multi-Vendor Marketplace Solutions', description: 'Support multiple sellers with separate storefronts, listings, fulfillment, and payout workflows.', icon: 'vendors' },
  { title: 'Vendor Management Systems', description: 'Handle seller onboarding, verification, catalog approvals, permissions, and account support.', icon: 'vendor-management' },
  { title: 'Product Catalog Management', description: 'Organize seller listings, product attributes, media, categories, and catalog review states.', icon: 'catalog' },
  { title: 'Search & Filtering Capabilities', description: 'Help users narrow marketplace listings by category, attributes, availability, location, or price.', icon: 'filter' },
  { title: 'Review & Rating Systems', description: 'Collect and display buyer feedback with moderation, reporting, and verified-purchase rules.', icon: 'reviews' },
  { title: 'Payment Gateway Integration', description: 'Connect payment providers and coordinate transaction states, refunds, and seller payouts.', icon: 'market-payment' },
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

export function ServiceOfferingIcon({ name }: { name: IconName }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.65, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" {...common}>
    {name === 'custom' && <><rect x="11" y="5" width="18" height="30" rx="4" /><path d="M17 9h6M17 30h6" /><path d="m30 7 1.2 2.8L34 11l-2.8 1.2L30 15l-1.2-2.8L26 11l2.8-1.2L30 7Z" /></>}
    {name === 'ios' && <><rect x="11" y="5" width="18" height="30" rx="4" /><path d="M17 9h6M17 30h6" /><path d="M20 15c-2-2-5-.3-5 2.3 0 2.2 1.6 5 3.1 5 .8 0 1.2-.5 1.9-.5s1.1.5 1.9.5c1.4 0 2.7-2 3.1-3.4-2.4-1-2.4-3.6 0-4.5-1.7-2.1-3.7-1.5-5-.4Z" /><path d="M20 14c.1-1.5 1.1-2.4 2.6-2.6" /></>}
    {name === 'android' && <><rect x="11" y="5" width="18" height="30" rx="4" /><path d="M17 9h6M17 30h6" /><path d="M16 18a4 4 0 0 1 8 0M15 18h10v5H15zM17 14l-1.5-2M23 14l1.5-2M18 20v1M22 20v1" /></>}
    {name === 'cross-platform' && <><rect x="7" y="9" width="15" height="25" rx="3" /><rect x="22" y="5" width="12" height="21" rx="3" /><path d="M12 13h5M12 30h5M26 9h4M26 22h4" /></>}
    {name === 'native' && <><rect x="11" y="5" width="18" height="30" rx="4" /><path d="M17 9h6M17 30h6M18 17l-3 3 3 3M22 17l3 3-3 3" /></>}
    {name === 'hybrid' && <><rect x="10" y="5" width="20" height="30" rx="4" /><path d="M15 9h10M15 30h10M20 14v12M14.5 20h11" /><circle cx="20" cy="20" r="7" /></>}
    {name === 'pwa' && <><rect x="5" y="7" width="24" height="19" rx="3" /><path d="M5 12h24M9 9.5h.1M12 9.5h.1" /><rect x="23" y="18" width="11" height="17" rx="2.5" /><path d="M26 21h5M27 32h3" /></>}
    {name === 'design' && <><rect x="6" y="7" width="28" height="25" rx="3" /><path d="M6 13h28M11 10h.1M15 10h.1M11 19h9v8h-9zM23 19h6M23 23h6M23 27h4" /></>}
    {name === 'prototype' && <><path d="m8 29 3-8L27 5l8 8-16 16-8 3Z" /><path d="m23 9 8 8M8 35h24M12 21l7 7" /></>}
    {name === 'support' && <><path d="M31 17a12 12 0 0 0-21-7L7 13M9 7v6h6M9 23a12 12 0 0 0 21 7l3-3M31 33v-6h-6" /><path d="m17 23 3-6 3 6M18 21h4" /></>}
    {name === 'aso' && <><path d="M7 32h27M10 28V21h5v7M19 28V15h5v13M28 28V9h5v19" /><path d="m10 15 7-5 6 1 8-6M26 5h5v5" /></>}
    {name === 'wearable' && <><rect x="12" y="11" width="16" height="18" rx="5" /><path d="M16 11V6h8v5M16 29v5h8v-5M20 16v5l3 2" /></>}
    {name === 'website' && <><rect x="5" y="7" width="30" height="26" rx="3" /><path d="M5 13h30M10 10h.1M14 10h.1M11 19h18M11 23h12M11 28h8" /></>}
    {name === 'web-app' && <><rect x="5" y="6" width="30" height="28" rx="3" /><path d="M5 13h30M11 19h7v6h-7zM22 19h7M22 23h7M11 29h18" /></>}
    {name === 'commerce' && <><path d="M6 8h4l3.5 17h16l4-12H12" /><path d="M16 17h12M16 21h10" /><circle cx="17" cy="30" r="2" /><circle cx="28" cy="30" r="2" /></>}
    {name === 'cms' && <><rect x="7" y="6" width="26" height="28" rx="3" /><path d="M13 12h14M13 17h14M13 22h9M13 28h14M28 22l3 3-3 3" /></>}
    {name === 'responsive' && <><rect x="4" y="8" width="23" height="18" rx="2.5" /><path d="M11 32h9M15.5 26v6" /><rect x="27" y="14" width="9" height="18" rx="2" /><path d="M30 17h3M30 29h3" /></>}
    {name === 'ux' && <><path d="M8 6v22l6-6 5 10 4-2-5-10h9L8 6Z" /><rect x="25" y="8" width="10" height="10" rx="2" /><path d="M28 13h4" /></>}
    {name === 'frontend' && <><path d="m14 12-8 8 8 8M26 12l8 8-8 8M23 8l-6 24" /><path d="M4 5h32v30H4z" /></>}
    {name === 'backend' && <><rect x="7" y="6" width="26" height="9" rx="2" /><rect x="7" y="17" width="26" height="9" rx="2" /><path d="M12 10h.1M12 21h.1M19 10h9M19 21h9M10 31h20" /></>}
    {name === 'fullstack' && <><path d="m20 5 14 8-14 8-14-8 14-8Z" /><path d="m6 20 14 8 14-8M6 27l14 8 14-8" /></>}
    {name === 'api' && <><circle cx="8" cy="20" r="4" /><circle cx="32" cy="9" r="4" /><circle cx="32" cy="31" r="4" /><circle cx="20" cy="20" r="4" /><path d="m12 19 4-1M23 18l5-6M23 22l5 6" /></>}
    {name === 'spa' && <><rect x="5" y="6" width="30" height="28" rx="3" /><path d="M5 13h30M10 10h.1M14 10h.1M20 24h10M26 20l4 4-4 4M11 19h4" /></>}
    {name === 'hosting' && <><rect x="7" y="5" width="26" height="12" rx="2" /><rect x="7" y="23" width="26" height="12" rx="2" /><path d="M12 9h.1M12 27h.1M18 11h10M18 29h7M24 22l3 3 6-7" /></>}
    {name === 'seo' && <><circle cx="17" cy="17" r="10" /><path d="m24 24 9 9M12 20l4-5 4 3 4-6" /><path d="M20 12h4v4" /></>}
    {name === 'performance' && <><path d="M7 29a15 15 0 1 1 26 0" /><path d="M10 27h20M20 20l7-7M11 19h.1M29 19h.1" /><circle cx="20" cy="20" r="2" /></>}
    {name === 'api-build' && <><circle cx="8" cy="20" r="4" /><circle cx="20" cy="9" r="4" /><circle cx="32" cy="20" r="4" /><circle cx="20" cy="31" r="4" /><path d="m11 17 6-6M23 11l6 6M29 23l-6 6M17 29l-6-6" /></>}
    {name === 'integration' && <><rect x="5" y="13" width="10" height="14" rx="2" /><rect x="25" y="13" width="10" height="14" rx="2" /><path d="M15 17h10M15 23h10M18 14l-3 3 3 3M22 21l3 3-3 3" /></>}
    {name === 'rest' && <><path d="M7 8h26v24H7zM7 14h26" /><circle cx="11" cy="11" r=".7" /><circle cx="14" cy="11" r=".7" /><path d="M13 21h6M13 25h14M13 29h10" /></>}
    {name === 'soap' && <><path d="M11 5h13l7 7v23H11zM24 5v8h7" /><path d="M16 20h10M16 25h10M16 30h7" /><path d="m7 14-3 6 3 6M33 14l3 6-3 6" /></>}
    {name === 'strategy' && <><circle cx="20" cy="20" r="14" /><circle cx="20" cy="20" r="8" /><path d="m20 20 11-11M26 9h5v5M9 31l5-5" /></>}
    {name === 'security' && <><path d="M20 5 32 10v9c0 8-5 13-12 16C13 32 8 27 8 19v-9l12-5Z" /><path d="m14 20 4 4 8-9" /></>}
    {name === 'gateway' && <><path d="M6 11h10M6 20h10M6 29h10M16 11l7 9-7 9M23 20h11" /><circle cx="34" cy="20" r="2" /></>}
    {name === 'monitoring' && <><rect x="5" y="7" width="30" height="26" rx="3" /><path d="M10 25h5l3-9 5 13 3-7h4" /><path d="M11 12h8" /></>}
    {name === 'microservices' && <><rect x="5" y="7" width="11" height="11" rx="2" /><rect x="24" y="7" width="11" height="11" rx="2" /><rect x="14.5" y="24" width="11" height="11" rx="2" /><path d="m16 13 8 0M12 18l5 6M28 18l-5 6" /></>}
    {name === 'documentation' && <><path d="M10 5h14l7 7v23H10zM24 5v8h7" /><path d="m15 22 3 3 6-7M15 31h11" /></>}
    {name === 'realtime' && <><path d="M5 21h5l3-9 6 17 4-13 3 5h9" /><circle cx="7" cy="21" r="2" /><circle cx="33" cy="21" r="2" /></>}
    {name === 'versioning' && <><circle cx="10" cy="8" r="3" /><circle cx="29" cy="16" r="3" /><circle cx="10" cy="32" r="3" /><circle cx="29" cy="32" r="3" /><path d="M10 11v8c0 4 3 5 7 5h6c4 0 6-2 6-5M10 29v-4c0-4 3-5 7-5h6" /></>}
    {name === 'payment' && <><rect x="5" y="9" width="30" height="22" rx="3" /><path d="M5 16h30M11 24h8M26 25h3" /><path d="m25 5 4 4-4 4" /></>}
    {name === 'social' && <><circle cx="10" cy="20" r="5" /><circle cx="30" cy="10" r="5" /><circle cx="30" cy="30" r="5" /><path d="m15 18 10-6M15 22l10 6" /></>}
    {name === 'geolocation' && <><path d="M32 17c0 9-12 18-12 18S8 26 8 17a12 12 0 1 1 24 0Z" /><circle cx="20" cy="17" r="4" /><path d="M5 34h30" /></>}
    {name === 'storefront' && <><path d="M7 16h26v18H7zM5 16l3-10h24l3 10" /><path d="M5 16a4 4 0 0 0 8 0 4 4 0 0 0 8 0 4 4 0 0 0 8 0 4 4 0 0 0 6 0M12 34V23h8v11M24 23h5v5h-5z" /></>}
    {name === 'platform' && <><rect x="5" y="8" width="13" height="24" rx="2" /><rect x="22" y="8" width="13" height="24" rx="2" /><path d="M9 13h5M26 13h5M18 17h4M18 23h4M18 29h4" /></>}
    {name === 'cart' && <><path d="M5 7h4l3 18h17l4-13H10" /><path d="M14 17h14M15 21h11" /><circle cx="16" cy="31" r="2" /><circle cx="28" cy="31" r="2" /><path d="M19 5v7M16 9h6" /></>}
    {name === 'shop-app' && <><rect x="11" y="5" width="18" height="30" rx="4" /><path d="M17 9h6M17 30h6M15 15h10l-1 7h-8l-1-7ZM17 15l1-3h4l1 3" /><circle cx="18" cy="25" r=".8" /><circle cx="23" cy="25" r=".8" /></>}
    {name === 'products' && <><path d="m20 5 14 7.5v15L20 35 6 27.5v-15L20 5Z" /><path d="m6 12.5 14 8 14-8M20 20.5V35M13 8.8l14 8" /></>}
    {name === 'inventory' && <><path d="M6 11 20 5l14 6v18l-14 6-14-6V11Z" /><path d="m6 11 14 7 14-7M20 18v17M12 8l14 7" /><path d="M14 23h4M22 26h4" /></>}
    {name === 'orders' && <><path d="M11 6h18v29H11zM15 12h10M15 18h10M15 24h6" /><path d="m16 30 3 3 7-8" /><path d="M7 11v24h18" /></>}
    {name === 'crm' && <><circle cx="20" cy="13" r="5" /><circle cx="9" cy="18" r="3.5" /><circle cx="31" cy="18" r="3.5" /><path d="M10 33c0-6 4-10 10-10s10 4 10 10M4 31c0-4 2-7 6-8M36 31c0-4-2-7-6-8" /></>}
    {name === 'analytics' && <><path d="M6 34V6M6 34h29" /><rect x="11" y="23" width="5" height="11" rx="1" /><rect x="20" y="16" width="5" height="18" rx="1" /><rect x="29" y="9" width="5" height="25" rx="1" /><path d="m10 18 8-5 6 1 9-8" /></>}
    {name === 'shop-seo' && <><path d="M7 32V18h6v14M17 32V11h6v21M27 32V5h6v27M5 35h30" /><circle cx="30" cy="11" r="6" /><path d="m34 15 3 3" /></>}
    {name === 'automation' && <><circle cx="20" cy="20" r="5" /><path d="M20 4v5M20 31v5M4 20h5M31 20h5M8.7 8.7l3.5 3.5m15.6 15.6 3.5 3.5m0-22.6-3.5 3.5m-15.6 15.6-3.5 3.5" /><path d="M20 15v5l4 2" /></>}
    {name === 'marketplace' && <><path d="M6 16h28v18H6zM5 16l3-10h24l3 10" /><path d="M5 16a4 4 0 0 0 8 0 4 4 0 0 0 8 0 4 4 0 0 0 8 0 4 4 0 0 0 6 0M11 22h8v12M23 22h7v6h-7z" /><circle cx="20" cy="11" r="2" /></>}
    {name === 'vendors' && <><circle cx="20" cy="12" r="4" /><circle cx="8" cy="16" r="3" /><circle cx="32" cy="16" r="3" /><path d="M11 33c0-6 3-10 9-10s9 4 9 10M3 31c0-5 2-8 6-9M37 31c0-5-2-8-6-9" /><path d="M15 6h10" /></>}
    {name === 'market-custom' && <><path d="m20 5 13 7v16l-13 7-13-7V12l13-7Z" /><path d="m7 12 13 8 13-8M20 20v15M14 9l13 8" /><path d="M17 15h6M20 12v6" /></>}
    {name === 'market-site' && <><rect x="5" y="6" width="30" height="28" rx="3" /><path d="M5 13h30M10 10h.1M14 10h.1M9 18h9v11H9zM22 19h9M22 23h9M22 27h6M13 22h2M13 26h2" /></>}
    {name === 'vendor-management' && <><circle cx="16" cy="13" r="4" /><path d="M7 31c0-6 3-10 9-10 3 0 5 1 7 3" /><circle cx="29" cy="27" r="6" /><path d="M29 23v8M25 27h8M28 5h7M31.5 2v6" /></>}
    {name === 'market-payment' && <><rect x="5" y="9" width="30" height="22" rx="3" /><path d="M5 16h30M11 24h8M26 25h3M20 5h12M29 2l3 3-3 3" /></>}
    {name === 'escrow' && <><path d="M20 5 32 10v9c0 8-5 13-12 16C13 32 8 27 8 19v-9l12-5Z" /><path d="M13 18h14M24 15l3 3-3 3M27 24H13M16 21l-3 3 3 3" /></>}
    {name === 'reviews' && <><path d="m20 5 4.3 8.7 9.6 1.4-7 6.8 1.7 9.6-8.6-4.5-8.6 4.5 1.7-9.6-7-6.8 9.6-1.4L20 5Z" /><path d="M12 35h16" /></>}
    {name === 'filter' && <><circle cx="17" cy="17" r="9" /><path d="m24 24 9 9M9 12h16M12 17h10M15 22h4" /><path d="M29 7h6v6" /></>}
    {name === 'catalog' && <><rect x="6" y="6" width="12" height="12" rx="2" /><rect x="22" y="6" width="12" height="12" rx="2" /><rect x="6" y="22" width="12" height="12" rx="2" /><rect x="22" y="22" width="12" height="12" rx="2" /><path d="M10 10h4M26 10h4M10 26h4M26 26h4" /></>}
    {name === 'transactions' && <><path d="M10 5h20v30H10zM15 12h10M15 18h10M15 24h6" /><path d="m22 28 3 3 6-7M7 11v24h18" /></>}
    {name === 'user-centered' && <><circle cx="20" cy="13" r="5" /><path d="M10 34c0-7 4-11 10-11s10 4 10 11M4 13h5M31 13h5M20 3v4M20 31v5" /><circle cx="20" cy="13" r="10" /></>}
    {name === 'design-strategy' && <><circle cx="19" cy="20" r="13" /><circle cx="19" cy="20" r="7" /><path d="m19 20 12-12M25 8h6v6M7 33l5-5" /></>}
    {name === 'visual-design' && <><path d="M4 20s6-10 16-10 16 10 16 10-6 10-16 10S4 20 4 20Z" /><circle cx="20" cy="20" r="5" /><path d="m29 6 1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z" /></>}
    {name === 'adaptive-design' && <><rect x="4" y="8" width="21" height="16" rx="2" /><path d="M10 30h9M14.5 24v6" /><rect x="27" y="12" width="9" height="19" rx="2" /><path d="M30 15h3M30 28h3" /></>}
    {name === 'accessibility' && <><circle cx="20" cy="8" r="3" /><path d="M9 15h22M20 12v11M14 34l6-11 6 11M13 16l-4 9M27 16l4 9" /></>}
    {name === 'usability-testing' && <><circle cx="17" cy="17" r="10" /><path d="m24 24 9 9M12 17l4 4 7-8" /><path d="M8 6 5 9M26 6l3 3" /></>}
    {name === 'design-system' && <><rect x="5" y="5" width="12" height="12" rx="2" /><rect x="23" y="5" width="12" height="12" rx="2" /><rect x="5" y="23" width="12" height="12" rx="2" /><rect x="23" y="23" width="12" height="12" rx="2" /><path d="M11 11h.1M29 11h.1M11 29h.1M29 29h.1" /></>}
    {name === 'collaboration' && <><circle cx="13" cy="14" r="4" /><circle cx="27" cy="14" r="4" /><path d="M5 32c0-6 3-10 8-10 3 0 5 1 7 4 2-3 4-4 7-4 5 0 8 4 8 10M20 14h.1M20 19v6" /><path d="m17 22 3 3 3-3" /></>}
    {name === 'optimization' && <><path d="M6 33h29M9 29V21h5v8M19 29V15h5v14M29 29V8h5v21" /><path d="m9 16 8-6 6 2 10-8M28 4h5v5" /></>}
  </svg>;
}

function ServiceOfferingGrid({ id, label, heading, description, services }: { id: string; label?: string; heading: string; description: string; services: ServiceOffering[] }) {
  const reduceMotion = useReducedMotion();
  return <section className="service-offerings" data-theme="light" aria-labelledby={id}>
    <header className="service-offerings-heading">
      {label && <span className="service-eyebrow">{label}</span>}
      <h2 id={id}>{heading.split('|').map((line, index) => <span key={`${id}-${index}`}>{line}</span>)}</h2>
      <p>{description}</p>
    </header>
    <div className="service-offerings-grid">
      {services.map((service, index) => <motion.article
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
