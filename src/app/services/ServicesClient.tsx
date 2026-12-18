'use client';

import Link from 'next/link';
import { Activity, ArrowDown, ArrowUpRight, Cable, Check, ClipboardCheck, CloudCog, Network, Workflow } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Divider } from '@/components/ui';
import { capabilities } from '@/components/home/home-content';
import ServicesHeroVisual from './ServicesHeroVisual';

const capabilityIcons = {
  deployment: Cable,
  network: Network,
  automation: Workflow,
  platform: CloudCog,
  observability: Activity,
  validation: ClipboardCheck,
} as const;

const engagementModels = [
  {
    number: '01',
    title: 'Defined Project Package',
    text: 'A defined work package with agreed scope, deliverables, responsibilities and acceptance criteria.',
  },
  {
    number: '02',
    title: 'Time-and-Materials Support',
    text: 'Project support aligned to agreed priorities, working arrangements and access requirements.',
  },
  {
    number: '03',
    title: 'Recurring Managed Operations',
    text: 'A recurring operations model considered against management approval and confirmed delivery capacity.',
  },
] as const;

const scopeItems = [
  'Scope and expected outcomes',
  'Assumptions and dependencies',
  'Client responsibilities',
  'Applicable tools and access requirements',
  'Deliverables and acceptance criteria',
  'Support and operational coverage, where applicable',
] as const;

const technicalContext = [
  'Data center deployment',
  'Network implementation',
  'Infrastructure as code',
  'CI/CD and platform environments',
  'Monitoring and incident workflows',
  'Inspection and test evidence',
] as const;

export default function ServicesClient() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="capabilities-page">
      <section className="capabilities-hero dark" data-theme="dark" aria-labelledby="capabilities-title">
        <div className="capabilities-hero-copy">
          <p className="eyebrow">ACS / Capabilities</p>
          <motion.h1
            id="capabilities-title"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.2, 0.7, 0.1, 1] }}
          >
            Infrastructure Services for Every Stage of Delivery
          </motion.h1>
          <motion.p
            className="capabilities-hero-lead"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.12 }}
          >
            From deployment readiness and network implementation to automation, platform operations and technical turnover, engage ACS for a defined work package or an integrated scope.
          </motion.p>
          <div className="capabilities-hero-actions">
            <Link className="button" href="/consultation">Discuss a Project <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link className="capabilities-text-link" href="#capability-list">Explore Capabilities <ArrowDown size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="capabilities-hero-art" aria-hidden="true">
          <ServicesHeroVisual />
        </div>
        <Divider at="72%" />
      </section>

      <section className="capabilities-overview" id="capability-list" aria-labelledby="capability-list-title">
        <div className="capabilities-section-heading">
          <div>
            <p className="eyebrow">Six connected service pillars</p>
            <h2 id="capability-list-title">Infrastructure delivery, from readiness to turnover.</h2>
          </div>
          <p>The outcome statements describe project objectives. Scope, deliverables and acceptance criteria are confirmed for each engagement.</p>
        </div>

        <ol className="capability-grid">
          {capabilities.map((capability, index) => {
            const Icon = capabilityIcons[capability.icon];

            return (
              <motion.li
                key={capability.number}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: reduceMotion ? 0 : (index % 3) * 0.06 }}
              >
                <article className="capability-card" aria-labelledby={`capability-${capability.number}`}>
                  <div className="capability-card-top">
                    <span className="capability-number">{capability.number} <span>/ 06</span></span>
                    <span className="capability-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.55} /></span>
                  </div>
                  <h3 id={`capability-${capability.number}`}>{capability.title}</h3>
                  <p className="capability-summary">{capability.summary}</p>

                  <div className="capability-detail-block">
                    <p className="capability-detail-label">Outcome focus</p>
                    <ul className="capability-outcomes">
                      {capability.outcomes.map((outcome) => <li key={outcome}><Check size={14} aria-hidden="true" />{outcome}</li>)}
                    </ul>
                  </div>

                  <div className="capability-detail-block capability-deliverables-block">
                    <p className="capability-detail-label">Selected deliverables</p>
                    <ul className="capability-deliverables">
                      {capability.deliverables.slice(0, 4).map((deliverable) => <li key={deliverable}>{deliverable}</li>)}
                    </ul>
                  </div>

                  <Link className="capability-card-link" href={capability.href} aria-label={`Explore ${capability.title}`}>
                    Explore Capability <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              </motion.li>
            );
          })}
        </ol>

        <div className="capabilities-technical-context">
          <div>
            <p className="eyebrow">Technical context</p>
            <p>Specific tools, access and responsibilities are confirmed for each agreed scope.</p>
          </div>
          <ul aria-label="Technical work areas">
            {technicalContext.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="capabilities-engagement dark" data-theme="dark" aria-labelledby="engagement-title">
        <div className="capabilities-engagement-heading">
          <div>
            <p className="eyebrow">Engagement models</p>
            <h2 id="engagement-title">A delivery model shaped around the work.</h2>
          </div>
          <p>Engagement options are subject to management approval and confirmed delivery capacity.</p>
        </div>
        <ol className="engagement-grid">
          {engagementModels.map((model) => (
            <li key={model.number}>
              <Divider at="76%" />
              <span className="engagement-number">{model.number}</span>
              <h3>{model.title}</h3>
              <p>{model.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="capabilities-scope" aria-labelledby="scope-title">
        <div className="capabilities-scope-copy">
          <p className="eyebrow">Scope and responsibilities</p>
          <h2 id="scope-title">Clear expectations for every work package.</h2>
          <p>Each engagement is defined around its individual project scope. The working plan establishes what is included, what each team owns and how completion will be reviewed.</p>
        </div>
        <ul className="scope-checklist">
          {scopeItems.map((item, index) => (
            <li key={item}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{item}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="capabilities-cta dark" data-theme="dark" aria-labelledby="capabilities-cta-title">
        <div>
          <p className="eyebrow">Start with the work to be done</p>
          <h2 id="capabilities-cta-title">Discuss a defined infrastructure work package.</h2>
        </div>
        <p>Share the project context, delivery stage and support required. ACS can discuss a defined package or an integrated scope.</p>
        <div className="capabilities-cta-actions">
          <Link className="button" href="/consultation">Discuss a Project <ArrowUpRight size={17} aria-hidden="true" /></Link>
          <Link className="capabilities-text-link" href="/contact">Contact ACS <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <Divider at="72%" />
      </section>
    </div>
  );
}
