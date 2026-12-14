'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { ServicePillar, ServiceStage } from './service-experience';
import { ServiceOfferingIcon, type IconName } from './ServiceOfferingsSection';

const smooth = [0.22, 1, 0.36, 1] as const;

function iconForOutput(output: string): IconName {
  const text = output.toLowerCase();
  if (/auth|secur|credential|permission|privacy|secret|access control/.test(text)) return 'security';
  if (/endpoint|webhook|api contract|payload|data.flow|field mapping|idempot|reconcil|system|integration|sync|record|ownership/.test(text)) return 'api-build';
  if (/error|retry|recover|monitor|log|alert|rate.limit|runbook|failure|timeout|dead.letter|diagnostic/.test(text)) return 'monitoring';
  if (/test|qa|quality|defect|validat|cross.browser|device check|usability/.test(text)) return 'usability-testing';
  if (/core web|vital|speed|latency|bundle|loading performance/.test(text)) return 'performance';
  if (/analytics|event|track|report|measure|conversion|baseline|experiment|performance review/.test(text)) return 'analytics';
  if (/campaign|audience|keyword|seo|search|channel|content|landing page|budget/.test(text)) return 'seo';
  if (/checkout|cart|payment|shipping|purchase|fulfillment|refund/.test(text)) return /payment/.test(text) ? 'payment' : 'cart';
  if (/order|transaction/.test(text)) return 'orders';
  if (/catalog|product|inventory|collection/.test(text)) return /inventory/.test(text) ? 'inventory' : 'catalog';
  if (/mobile|ios|android|device|platform|os support|store listing|app release/.test(text)) return 'platform';
  if (/prototype|wireframe|interface|screen|visual|design|typograph|accessibility|responsive|component library/.test(text)) return /system|component library|tokens/.test(text) ? 'design-system' : 'design';
  if (/deploy|launch|environment|production|handoff|hosting|rollback|release|submission/.test(text)) return 'hosting';
  if (/architecture|assumption|risk|requirement|scope|discovery|stakeholder|journey|user flow|priority|strategy|roadmap|brief/.test(text)) return 'strategy';
  if (/code|implementation|connector|application|service layer|middleware/.test(text)) return 'api';
  return 'documentation';
}

function OutputList({ outputs, variant }: { outputs: string[]; variant: 'scope' | 'delivery' }) {
  return <ul className={`service-output-list service-output-list--${variant}`}>
    {outputs.map((output) => <li key={output}>
      <span className="service-output-icon" aria-hidden="true">
        {variant === 'scope'
          ? <svg className="service-output-check" viewBox="0 0 16 16" fill="none"><path d="m3.25 8.2 3 3 6.5-6.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          : <ServiceOfferingIcon name={iconForOutput(output)} />}
      </span>
      <span>{output}</span>
    </li>)}
  </ul>;
}

function moveTabFocus(event: KeyboardEvent<HTMLButtonElement>, index: number, count: number, orientation: 'horizontal' | 'vertical', select: (next: number) => void) {
  const previous = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';
  const next = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown';
  let target = index;
  if (event.key === previous) target = (index - 1 + count) % count;
  else if (event.key === next) target = (index + 1) % count;
  else if (event.key === 'Home') target = 0;
  else if (event.key === 'End') target = count - 1;
  else return;
  event.preventDefault();
  select(target);
  event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[target]?.focus();
}

export function ScopeSwitcher({ serviceTitle, pillars, showPanelKicker = true }: { serviceTitle: string; pillars: ServicePillar[]; showPanelKicker?: boolean }) {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const selected = pillars[active];
  if (!selected) return null;

  return <div className="service-scope">
    <div className="service-scope-tabs" role="tablist" aria-label={`${serviceTitle} service scope`}>
      {pillars.map((pillar, index) => <button key={pillar.label} className={active === index ? 'is-active' : ''} type="button" role="tab" id={`scope-tab-${index}`} aria-selected={active === index} aria-controls="scope-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={(event) => moveTabFocus(event, index, pillars.length, 'horizontal', setActive)}>
        <span>{String(index + 1).padStart(2, '0')}</span>{pillar.label}
      </button>)}
    </div>
    <div className="service-scope-panel-wrap">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={selected.label} className="service-scope-panel" id="scope-panel" role="tabpanel" aria-labelledby={`scope-tab-${active}`} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : 0.34, ease: smooth }}>
          {showPanelKicker && <span className="service-scope-kicker">{serviceTitle} / {selected.label}</span>}
          <h3>{selected.title}</h3>
          <p>{selected.description}</p>
          <OutputList outputs={selected.outputs} variant="scope" />
          <a href="#start">Discuss this scope <span aria-hidden="true">↗</span></a>
        </motion.div>
      </AnimatePresence>
    </div>
  </div>;
}

export function DeliveryStepper({ serviceTitle, stages }: { serviceTitle: string; stages: ServiceStage[] }) {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const selected = stages[active];
  if (!selected) return null;

  return <div className="service-delivery">
    <div className="service-delivery-nav" role="tablist" aria-label={`${serviceTitle} delivery stages`} aria-orientation="vertical">
      {stages.map((stage, index) => <button key={stage.title} type="button" role="tab" id={`delivery-tab-${index}`} aria-selected={active === index} aria-controls="delivery-panel" tabIndex={active === index ? 0 : -1} className={active === index ? 'is-active' : ''} onClick={() => setActive(index)} onKeyDown={(event) => moveTabFocus(event, index, stages.length, 'vertical', setActive)}>
        <span className="service-delivery-number">{String(index + 1).padStart(2, '0')}</span><span className="service-delivery-title">{stage.title}</span>
      </button>)}
    </div>
    <div className="service-delivery-content-wrap">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={selected.title} className="service-delivery-content" id="delivery-panel" role="tabpanel" aria-labelledby={`delivery-tab-${active}`} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : 0.34, ease: smooth }}>
          <span className="service-eyebrow">Stage {String(active + 1).padStart(2, '0')} / {String(stages.length).padStart(2, '0')}</span>
          <h3>{selected.title}</h3>
          <p>{selected.description}</p>
          <span className="service-delivery-output-label">What this stage produces</span>
          <OutputList outputs={selected.outputs} variant="delivery" />
        </motion.div>
      </AnimatePresence>
    </div>
  </div>;
}

export function FaqAccordion({ faqs }: { faqs: string[][] }) {
  const [open, setOpen] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  return <div className="service-faq-list">
    {faqs.map(([question, answer], index) => {
      const isOpen = open === index;
      const panelId = `service-faq-answer-${index}`;
      return <article className={`service-faq-item${isOpen ? ' is-open' : ''}`} key={question}>
        <motion.button className="service-faq-question" type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? null : index)} whileTap={reduceMotion ? undefined : { scale: 0.995 }}>
          <span>{question}</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path className="service-faq-toggle-horizontal" d="M5 12h14" /><path className="service-faq-toggle-vertical" d="M12 5v14" /></svg></i>
        </motion.button>
        <AnimatePresence initial={false}>
          {isOpen && <motion.div className="service-faq-answer" id={panelId} role="region" aria-label={question} initial={reduceMotion ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.28, ease: smooth }}>
            <p>{answer}</p>
          </motion.div>}
        </AnimatePresence>
      </article>;
    })}
  </div>;
}
