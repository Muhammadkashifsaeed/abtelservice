'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Check, ClipboardCheck, FileCheck2, Minus, Plus, ShieldCheck } from 'lucide-react';
import { Divider } from '@/components/ui';
import { infrastructureServices } from './infrastructure-services';
import type { InfrastructureService } from './infrastructure-services';

const JourneyModelScene = dynamic(() => import('@/scenes/JourneyModelScene'), {
  ssr: false,
  loading: () => <div className="infra-scene-fallback" aria-hidden="true"><i /><b /></div>,
});

const serviceBySlug = new Map<string, InfrastructureService>(infrastructureServices.map((service) => [service.slug, service]));

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.48, delay: reduceMotion ? 0 : delay, ease: [0.2, 0.7, 0.1, 1] }}
    >
      {children}
    </motion.div>
  );
}

function BulletList({ items, numbered = false }: { items: readonly string[]; numbered?: boolean }) {
  return (
    <ol className={`infra-list${numbered ? ' infra-list-numbered' : ''}`}>
      {items.map((item, index) => (
        <li key={item}>
          {numbered ? <span className="infra-list-number">{String(index + 1).padStart(2, '0')}</span> : <Check size={16} aria-hidden="true" />}
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

export default function InfrastructureServicePage({ service }: { service: InfrastructureService }) {
  const reduceMotion = useReducedMotion();
  const related = service.related.flatMap((slug) => {
    const item = serviceBySlug.get(slug);
    return item ? [item] : [];
  });
  const inquiryHref = `/consultation?service=${encodeURIComponent(service.slug)}`;

  return (
    <div className="infra-service-page" data-service={service.slug}>
      <section className="infra-service-hero dark" data-theme="dark" aria-labelledby="infra-service-title">
        <nav className="infra-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/services">Capabilities</Link></li>
            <li aria-current="page">{service.title}</li>
          </ol>
        </nav>
        <div className="infra-service-hero-copy">
          <p className="eyebrow">Capability {service.number} / 06</p>
          <motion.h1
            id="infra-service-title"
            initial={reduceMotion ? false : { opacity: 0, y: 24, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.68, ease: [0.2, 0.7, 0.1, 1] }}
          >
            {service.title}
          </motion.h1>
          <motion.p
            className="infra-service-lead"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.12 }}
          >
            {service.lead}
          </motion.p>
          <div className="infra-service-hero-actions">
            <Link className="button" href={inquiryHref}>{service.cta} <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link className="infra-back-link" href="/services"><ArrowLeft size={15} aria-hidden="true" /> All capabilities</Link>
          </div>
        </div>
        <div className="infra-service-hero-art" aria-hidden="true">
          <JourneyModelScene scene={service.scene} />
        </div>
        <div className="infra-service-hero-footer">
          <p>DEFINED WORK / CONTROLLED CHANGE / TRACEABLE HANDOFF</p>
        </div>
      </section>

      <section className="infra-service-overview" aria-labelledby="infra-overview-title">
        <Reveal className="infra-service-overview-copy">
          <p className="eyebrow">Service overview</p>
          <h2 id="infra-overview-title">Where this capability fits.</h2>
          <p>{service.overview}</p>
        </Reveal>
        <Reveal className="infra-use-cases" delay={0.08}>
          <div className="infra-module-heading">
            <span className="infra-module-icon"><ClipboardCheck size={18} aria-hidden="true" /></span>
            <h3>Relevant use cases</h3>
          </div>
          <BulletList items={service.useCases} />
        </Reveal>
      </section>

      <section className="infra-scope-section" aria-labelledby="infra-scope-title">
        <div className="infra-section-heading">
          <div>
            <p className="eyebrow">Defined scope</p>
            <h2 id="infra-scope-title">Work planned for this service.</h2>
          </div>
          <p>Activities are agreed for the individual project. Approval, access and authority boundaries are confirmed before work begins.</p>
        </div>
        <ol className="infra-scope-grid">
          {service.scope.map((item, index) => (
            <Reveal className="infra-scope-card" key={item} delay={(index % 3) * 0.04}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{item}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="infra-output-section dark" data-theme="dark" aria-labelledby="infra-outputs-title">
        <div className="infra-output-heading">
          <div>
            <p className="eyebrow">Evidence and handoff</p>
            <h2 id="infra-outputs-title">Useful outputs, agreed in advance.</h2>
          </div>
          <p>Deliverables are confirmed with the project team and reviewed against the agreed scope and acceptance criteria.</p>
        </div>
        <div className="infra-output-columns">
          <Reveal className="infra-output-panel">
            <div className="infra-module-heading">
              <span className="infra-module-icon"><FileCheck2 size={18} aria-hidden="true" /></span>
              <h3>Defined deliverables</h3>
            </div>
            <BulletList items={service.deliverables} />
          </Reveal>
          <Reveal className="infra-output-panel" delay={0.08}>
            <div className="infra-module-heading">
              <span className="infra-module-icon"><ShieldCheck size={18} aria-hidden="true" /></span>
              <h3>Tools and technical context</h3>
            </div>
            <p className="infra-tools-note">Examples below are subject to project scope, client approval and access. They are not claims of vendor partnership, certification or verified project experience.</p>
            <BulletList items={service.tools} />
          </Reveal>
        </div>
      </section>

      <section className="infra-quality-section" aria-labelledby="infra-quality-title">
        <div className="infra-section-heading">
          <div>
            <p className="eyebrow">Review and validation</p>
            <h2 id="infra-quality-title">Quality gates keep work reviewable.</h2>
          </div>
          <p>Checks and approvals are defined for the work package; they do not replace the client’s operating or acceptance authority.</p>
        </div>
        <ol className="infra-quality-list">
          {service.qualityGates.map((gate, index) => (
            <Reveal className="infra-quality-item" key={gate} delay={index * 0.04}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{gate}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="infra-inputs-section dark" data-theme="dark" aria-labelledby="infra-inputs-title">
        <div className="infra-section-heading">
          <div>
            <p className="eyebrow">Project prerequisites</p>
            <h2 id="infra-inputs-title">Inputs, assumptions and ownership.</h2>
          </div>
          <p>Client access, approvals and coordination are part of a defined delivery plan. Dependencies are surfaced before activities are scheduled.</p>
        </div>
        <div className="infra-inputs-grid">
          <div>
            <h3>Client inputs required</h3>
            <BulletList items={service.clientInputs} />
          </div>
          <div>
            <h3>Assumptions and dependencies</h3>
            <BulletList items={service.assumptions} />
          </div>
          <div>
            <h3>Client responsibilities</h3>
            <BulletList items={service.responsibilities} />
          </div>
        </div>
      </section>

      <section className="infra-acceptance-section" aria-labelledby="infra-acceptance-title">
        <Reveal className="infra-acceptance-copy">
          <p className="eyebrow">Completion criteria</p>
          <h2 id="infra-acceptance-title">Agree how the work will be accepted.</h2>
          <p>Acceptance criteria and approval authority are set with the client for each work package. Completion is reviewed against those agreed records and responsibilities.</p>
        </Reveal>
        <Reveal className="infra-acceptance-list" delay={0.08}>
          <BulletList items={service.acceptance} numbered />
        </Reveal>
      </section>

      <section className="infra-experience-note" aria-labelledby="infra-experience-title">
        <div>
          <p className="eyebrow">Relevant experience</p>
          <h2 id="infra-experience-title">Capability scope, without unverified project claims.</h2>
        </div>
        <p>Project references and measured outcomes are not presented here. They can be added when ACS provides and approves verified evidence.</p>
      </section>

      <section className="infra-faq-section" aria-labelledby="infra-faq-title">
        <div className="infra-faq-heading">
          <p className="eyebrow">Questions before kickoff</p>
          <h2 id="infra-faq-title">Frequently asked questions.</h2>
        </div>
        <div className="infra-faq-list">
          {service.faqs.map((faq) => (
            <details key={faq.question}>
              <summary>
                <span>{faq.question}</span>
                <span className="infra-faq-toggle" aria-hidden="true">
                  <Plus className="infra-faq-toggle-plus" size={17} strokeWidth={1.7} />
                  <Minus className="infra-faq-toggle-minus" size={17} strokeWidth={1.7} />
                </span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="infra-service-cta dark" data-theme="dark" aria-labelledby="infra-cta-title">
        <div>
          <p className="eyebrow">{service.number} / Discuss this capability</p>
          <h2 id="infra-cta-title">{service.cta}.</h2>
        </div>
        <p>Share the project stage, scope and approvals already in place. Inquiry context is carried to the consultation page for reference.</p>
        <Link className="button" href={inquiryHref}>{service.cta} <ArrowUpRight size={17} aria-hidden="true" /></Link>
        <Divider at="72%" />
      </section>

      <nav className="infra-related" aria-label="Related capabilities">
        <div>
          <p className="eyebrow">Related capabilities</p>
          <Link className="infra-related-overview" href="/services">All six capabilities <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <ul>
          {related.map((item) => (
            <li key={item.slug}><Link href={`/services/${item.slug}`}>{item.number} / {item.title}<ArrowUpRight size={15} aria-hidden="true" /></Link></li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
