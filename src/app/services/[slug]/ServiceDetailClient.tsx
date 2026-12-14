'use client';

import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useRef } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowLink, Divider } from '@/components/ui';
import LeadForm from '@/components/LeadForm';
import { DeliveryStepper, FaqAccordion, ScopeSwitcher } from './ServiceInteractiveSections';
import { ApiServicesSection, DesignServicesSection, EcommerceServicesSection, MarketplaceServicesSection, MobileServicesSection, WebServicesSection } from './ServiceOfferingsSection';
import { serviceExperience } from './service-experience';

const JourneyModelScene = dynamic(() => import('@/scenes/JourneyModelScene'), {
  ssr: false,
  loading: () => <div className="service-scene-fallback" aria-hidden="true"><i /><b /></div>,
});

const reveal = { hidden: { opacity: 0, y: 26 }, visible: { opacity: 1, y: 0 } };
const processHeadingLines: Record<string, [string, string]> = {
  'api-integrations': ['How API integrations', 'move from brief to launch.'],
  'web-development': ['How web development', 'moves from brief to launch.'],
  'mobile-app-development': ['How mobile apps', 'move from brief to launch.'],
  'e-commerce-solutions': ['How e-commerce', 'moves from brief to launch.'],
  'digital-marketing': ['How marketplace growth', 'moves from brief to launch.'],
  'ui-ux-design': ['How product design', 'moves from brief to launch.'],
};
const serviceIntroLabels: Record<string, string> = {
  'web-development': 'Web platforms for real workflows',
  'mobile-app-development': 'Mobile products for daily use',
  'digital-marketing': 'Marketing tied to measurable growth',
  'e-commerce-solutions': 'Commerce built around your operations',
  'ui-ux-design': 'Design grounded in user needs',
  'api-integrations': 'Reliable connections between systems',
};

type ServiceContent = {
  id: number; slug: string; title: string; short_title?: string; summary: string; intro?: string; why?: string;
  benefits: string[]; outcomes: string[]; deliverables: string[]; technologies: string[]; image?: string;
  gallery: { src: string; title: string; description: string }[]; process: string[]; faqs: string[][]; scene?: string; hero_scene?: string; cta_label?: string;
};

export default function ServiceDetailClient({ service, others }: { service: ServiceContent; others: ServiceContent[] }) {
  const s = service;
  const isWebDevelopment = s.slug === 'web-development';
  const hideServiceEyebrows = isWebDevelopment || s.slug === 'mobile-app-development' || s.slug === 'digital-marketing' || s.slug === 'e-commerce-solutions' || s.slug === 'ui-ux-design' || s.slug === 'api-integrations';
  const reduceMotion = useReducedMotion();
  const showcaseRef = useRef(null);
  const { scrollYProgress: showcaseProgress } = useScroll({ target: showcaseRef, offset: ['start end', 'end start'] });
  const imageScale = useTransform(showcaseProgress, [0, 0.5, 1], reduceMotion ? [1, 1, 1] : [1.1, 1, 1.1]);
  const imageY = useTransform(showcaseProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['-2.5%', '2.5%']);
  const imageRotate = useTransform(showcaseProgress, [0, 0.5, 1], reduceMotion ? [0, 0, 0] : [-0.65, 0, 0.65]);
  const ctaX = useMotionValue(0);
  const ctaY = useMotionValue(0);
  const smoothCtaX = useSpring(ctaX, { stiffness: 220, damping: 20 });
  const smoothCtaY = useSpring(ctaY, { stiffness: 220, damping: 20 });
  const lead = s.intro || s.summary;
  const experience = serviceExperience[s.slug];
  const processHeading = processHeadingLines[s.slug];
  const titleLines = s.slug === 'mobile-app-development'
    ? [s.title.split(' ').slice(0, 2).join(' '), ...s.title.split(' ').slice(2)]
    : s.title.split(' ');

  return <div className="service-page" data-service={s.slug}>
    <section className="service-vip-hero" data-theme="dark" data-service={s.slug}>
      <div className="service-hero-copy">
        {!hideServiceEyebrows && <motion.span className="service-eyebrow" initial={reduceMotion ? false : { opacity: 0, y: 12, filter: 'blur(5px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.65 }}>ACS / {s.short_title || s.title}</motion.span>}
        <motion.h1 initial={reduceMotion ? false : 'hidden'} animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.085, delayChildren: reduceMotion ? 0 : 0.1 } } }}>
          {titleLines.map((line, index) => <motion.span key={`${line}-${index}`} className={`service-title-line${s.slug === 'mobile-app-development' && index === 0 ? ' service-title-line--paired' : ''}`} variants={reduceMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.2 } } } : { hidden: { opacity: 0, y: 36, filter: 'blur(8px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.72, ease: [0.2, 0.7, 0.1, 1] } } }}>{line}</motion.span>)}
        </motion.h1>
        <motion.p className="service-hero-summary" initial={reduceMotion ? false : { opacity: 0, y: 22, filter: 'blur(5px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: reduceMotion ? 0 : 0.42, duration: 0.68, ease: [0.2, 0.7, 0.1, 1] }}>{s.summary}</motion.p>
        <motion.a className="service-hero-cta" href="#start" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.62, duration: 0.55, ease: [0.2, 0.7, 0.1, 1] }} whileHover={reduceMotion ? undefined : { scale: 1.035 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }} style={{ x: reduceMotion ? 0 : smoothCtaX, y: reduceMotion ? 0 : smoothCtaY }} onPointerMove={(event: ReactPointerEvent<HTMLAnchorElement>) => { if (!reduceMotion) { const r = event.currentTarget.getBoundingClientRect(); ctaX.set(((event.clientX - r.left - r.width / 2) / r.width) * 8); ctaY.set(((event.clientY - r.top - r.height / 2) / r.height) * 8); } }} onPointerLeave={() => { ctaX.set(0); ctaY.set(0); }}>Plan a project <span aria-hidden="true">↗</span></motion.a>
      </div>
      <div className="service-hero-visual" data-service={s.slug}>
        <JourneyModelScene scene={s.scene || s.hero_scene || s.slug} />
      </div>
    </section>

    <section className="service-intro-band" data-theme="light">
      <motion.div className="service-intro-kicker" variants={reveal} initial={reduceMotion ? false : 'hidden'} whileInView={reduceMotion ? undefined : 'visible'} viewport={{ once: true, amount: 0.2 }}><span className="service-eyebrow">{serviceIntroLabels[s.slug] || 'Service approach'}</span></motion.div>
      <motion.p className="service-intro-text" variants={reveal} initial={reduceMotion ? false : 'hidden'} whileInView={reduceMotion ? undefined : 'visible'} viewport={{ once: true, amount: 0.2 }}>{lead}</motion.p>
    </section>

    {s.slug === 'mobile-app-development' ? <MobileServicesSection /> : s.slug === 'web-development' ? <WebServicesSection /> : s.slug === 'api-integrations' ? <ApiServicesSection /> : s.slug === 'e-commerce-solutions' ? <EcommerceServicesSection /> : s.slug === 'digital-marketing' ? <MarketplaceServicesSection /> : s.slug === 'ui-ux-design' ? <DesignServicesSection /> : s.image && <section className="service-showcase" data-theme="dark" aria-label={`${s.title} visual showcase`} ref={showcaseRef}>
      <motion.div className="service-showcase-image" initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, ease: [0.2, 0.7, 0.1, 1] }} style={{ scale: imageScale, y: imageY, rotate: imageRotate }}>
        <Image src={s.image} alt={`${s.title} service visual: ${s.summary}`} width={1600} height={900} sizes="100vw" loading="lazy" />
      </motion.div>
    </section>}

    <section className="service-capabilities-section" data-theme="light" data-service={s.slug}>
      <div className="service-section-intro">{!hideServiceEyebrows && <span className="service-eyebrow">How we shape the work</span>}<h2><span>Make the important</span><span>decisions first.</span></h2>{s.why && <p>{s.why}</p>}</div>
      {experience && <ScopeSwitcher serviceTitle={s.title} pillars={experience.pillars} showPanelKicker={!hideServiceEyebrows} />}
    </section>

    {s.gallery?.length > 0 && <section className="service-gallery-section" data-theme="light" aria-label={`${s.title} service examples`}>
      <div className="service-gallery-header">{!hideServiceEyebrows && <span className="service-eyebrow">Designed around your operation</span>}<h2>{s.title}, shaped for real use.</h2><p>{s.summary}</p></div>
      <div className="service-gallery">
        {s.gallery.slice(0, 2).map((visual, index) => <motion.figure className="service-gallery-card" key={visual.src} initial={reduceMotion ? false : { opacity: 0, y: 26 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.12, duration: 0.6 }}>
          <div className="service-gallery-image"><Image src={visual.src} alt={`${s.title}: ${visual.title}`} width={1600} height={900} sizes="(max-width: 700px) 100vw, 50vw" loading="lazy" /></div>
          <figcaption>{!hideServiceEyebrows && <span>{String(index + 1).padStart(2, '0')} / {s.short_title || s.title}</span>}<h3>{visual.title}</h3><p>{visual.description}</p></figcaption>
        </motion.figure>)}
      </div>
    </section>}

    <section className="service-deliverables dark" data-theme="dark">
      <div className="service-section-intro">{!hideServiceEyebrows && <span className="service-eyebrow">What you can expect</span>}<h2>Clear scope.<br/>Useful handoff.</h2><p>Work is scoped to your goals and reviewed with your team at each meaningful milestone.</p></div>
      <div className="service-deliverable-columns">
        <div><Divider at="48%"/><h3>Business outcomes</h3><ul>{s.outcomes.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div><Divider at="48%"/><h3>Technical deliverables</h3><ul>{s.deliverables.map(item => <li key={item}>{item}</li>)}</ul></div>
      </div>
      <div className="service-tech-stack"><span className="service-eyebrow">Tools and technologies</span><div>{s.technologies.map(tech => <span key={tech}>{tech}</span>)}</div></div>
    </section>

    {experience && <section className="service-process" data-theme="light" data-service={s.slug}>
      <div className="service-section-intro">{!hideServiceEyebrows && <span className="service-eyebrow">Delivery approach</span>}<h2>{(processHeading || [`How ${s.title.toLowerCase()}`, 'moves from brief to launch.']).map((line, index) => <span key={`${s.slug}-process-${index}`}>{line}</span>)}</h2><p>Open a stage to see the decisions and handoff materials that keep the work reviewable.</p></div>
      <DeliveryStepper serviceTitle={s.title} stages={experience.stages} />
    </section>}

    {s.faqs?.length > 0 && <section className="service-faq" data-theme="light">
      <div className="service-section-intro">{!hideServiceEyebrows && <span className="service-eyebrow">Planning {s.title.toLowerCase()}</span>}<h2>Questions teams<br/>ask before kickoff.</h2></div>
      <FaqAccordion faqs={s.faqs} />
    </section>}

    <section className="service-contact dark" data-theme="dark" id="start"><div className="service-contact-heading">{!hideServiceEyebrows && <span className="service-eyebrow">Start a conversation</span>}<h2>Let’s make the<br/>next move count.</h2><p>Tell us what you’re working on. We’ll help clarify the right scope and next steps.</p></div><LeadForm service={s.title} /></section>

    {others.length > 0 && <section className="service-more" data-theme="light"><div><span className="service-eyebrow">Explore more</span><h2>Connected expertise.</h2></div><div className="service-more-links">{others.slice(0, 4).map(o => <ArrowLink key={o.id} to={`/services/${o.slug}`} href="" label="" direction="right">{o.title}</ArrowLink>)}</div></section>}
  </div>;
}
