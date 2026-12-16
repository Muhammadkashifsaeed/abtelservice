'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useText } from '@/lib/site';
import { ArrowLink, Divider } from '@/components/ui';
import { Phases } from '@/components/home/Phases';

const aboutCapabilities = [
  {
    title: 'Smart & secure systems',
    description: 'Protect user journeys and business data with thoughtful access controls, validation, and carefully managed integrations.',
    icon: <><path d="M12 3 19 6v5c0 4.5-2.8 7.6-7 10-4.2-2.4-7-5.5-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>,
  },
  {
    title: '24/7 Premium Support',
    description: 'Get round-the-clock help with incidents, maintenance, and operational questions from a team that knows your systems.',
    icon: <><path d="M4 13v-2a8 8 0 0 1 16 0v2" /><path d="M4 12h3v7H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 1-2ZM20 12h-3v7h2a2 2 0 0 0 2-2v-3a2 2 0 0 0-1-2ZM17 20a5 5 0 0 1-5 2" /></>,
  },
  {
    title: 'Professional team',
    description: 'Work with developers who care about their craft, take clear ownership, and build maintainable solutions.',
    icon: <><path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14" /><path d="M4 20h16" /></>,
  },
  {
    title: 'Open communication',
    description: 'Follow progress, risks, and decisions through regular reviews and clear updates from the people doing the work.',
    icon: <><path d="M4 5h16v12H9l-5 4V5Z" /><path d="M8 9h8M8 13h5" /><path d="M16 3h5v5" /></>,
  },
];
const aboutCustomerLogos = [1, 2, 3, 4, 5, 6];

function AnimatedStat({ value, suffix = '', label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    if (reduceMotion) {
      frame = requestAnimationFrame(() => setCount(value));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const startedAt = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - startedAt) / 1500, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.35 });

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reduceMotion, value]);

  return <div ref={ref} role="group" aria-label={`${label}: ${value}${suffix}`}>
    <strong aria-hidden="true">{count}{suffix}</strong>
    <span>{label}</span>
  </div>;
}

export default function AboutClient() {
  const t = useText();
  const reduceMotion = useReducedMotion();
  const principles = t('about.principles.items') as { title: string; text: string }[];
  const visualRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: visualRef, offset: ['start end', 'end start'] });
  const visualScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.1]);
  const title = t('about.hero.title');
  const text = t('about.hero.text');
  const titleWords = title.split(' ');
  const titleLines = [titleWords.slice(0, 5).join(' '), titleWords.slice(5).join(' ')];

  return (
    <>
      <section className="about-hero dark" data-theme="dark" aria-labelledby="about-page-title">
        <div className="about-hero-copy">
          <motion.h1 id="about-page-title" initial={reduceMotion ? false : 'hidden'} animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.065, delayChildren: reduceMotion ? 0 : 0.08 } } }}>
            {titleLines.map((line, index) => <motion.span className="about-title-line" key={`${line}-${index}`} aria-hidden="true" variants={reduceMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : { hidden: { opacity: 0, y: 26, filter: 'blur(7px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.64, ease: [0.2, 0.7, 0.1, 1] } } }}>{line}</motion.span>)}
            <span className="visually-hidden">{title}</span>
          </motion.h1>
        </div>
        <motion.div className="about-hero-aside" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.38, duration: 0.6 }}>
          <p>{text}</p>
          <ArrowLink to="/work">Explore selected work</ArrowLink>
        </motion.div>
        <Divider at="72%" />
      </section>

      {t('about.approach.image') && <section className="about-visual" data-theme="dark" ref={visualRef} aria-label="Web analytics workspace">
        <motion.div className="about-visual-image" style={{ scale: reduceMotion ? 1 : visualScale }}>
          <Image src={t('about.approach.image')} alt="A person reviewing website analytics on a laptop" width={1800} height={1200} sizes="(max-width: 800px) 100vw, 92vw" priority />
        </motion.div>
        <span className="about-visual-caption">WEB ANALYTICS / PERFORMANCE</span>
      </section>}

      <section className="story dark" data-theme="dark" aria-labelledby="about-story-title">
        <div className="story-grid">
          <motion.div className="story-left" initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.65 }}>
            <h2 id="about-story-title" className="story-heading">Design and engineering, working as one.</h2>
          </motion.div>
          <motion.div className="story-right" initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.65, delay: 0.08 }}>
            <p className="story-intro">We bring product thinking and engineering into the same conversation, so decisions stay grounded in real workflows.</p>
            <p className="story-detail">From discovery and architecture to delivery and support, we keep scope clear, decisions visible, and handoffs useful to the team that will own the work.</p>
          </motion.div>
        </div>
      </section>

      <section className="about-team-section dark" data-theme="dark" aria-labelledby="about-team-title">
        <div className="about-team-intro">
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
            <h2 id="about-team-title">A trusted team of software developers, pioneering innovative technology.</h2>
          </motion.div>
          <motion.div className="about-team-copy" initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay: 0.08 }}>
            <p>We’re an organized team focused on maximizing client value through thoughtful software and clear delivery.</p>
            <blockquote>We connect you with developers suited to your needs. Our work is grounded in principled service, client-first decisions, and thoughtful innovation.</blockquote>
          </motion.div>
        </div>
        <motion.div className="about-team-stats" role="group" initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55 }} aria-label="Company experience">
          <AnimatedStat value={150} suffix="+" label="Worldwide clients" />
          <AnimatedStat value={96} suffix="%" label="Client retention" />
          <AnimatedStat value={10} suffix="+" label="Years of experience" />
        </motion.div>
      </section>

      <section className="about-capabilities" data-theme="light" aria-labelledby="about-capabilities-title">
        <motion.div className="about-capabilities-copy" initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
          <h2 id="about-capabilities-title">Built with experience.<br />Scalable websites.</h2>
          <p>We create fast, search-friendly websites and applications that work smoothly across devices. From a well-structured monolith to a microfrontend architecture, we choose the right foundation for your product, then build for performance, security, and sustainable growth.</p>
        </motion.div>
        <div className="about-capability-grid">
          {aboutCapabilities.map((capability, index) => <motion.article className="about-capability-card" key={capability.title} initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.48, delay: reduceMotion ? 0 : index * 0.07 }}>
            <span className="about-capability-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{capability.icon}</svg></span>
            <div><span className="about-capability-index">0{index + 1}</span><h3>{capability.title}</h3><p>{capability.description}</p></div>
          </motion.article>)}
        </div>
      </section>

      <section className="band band-split about-approach" data-theme="light">
        <div className="band-head"><h2>{t('about.approach.title')}</h2></div>
        <div className="prose">
          <p>{t('about.approach.text')}</p>
          <ArrowLink to="/work">Explore selected work</ArrowLink>
        </div>
      </section>

      <section className="principles dark" data-theme="dark">
        <h2 className="display">{t('about.principles.title')}</h2>
        <ul>
          {principles.map((principle, index) => (
            <motion.li key={principle.title} initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, delay: index * 0.08 }}>
              <Divider at="70%" /><span className="principle-index">{String(index + 1).padStart(2, '0')}</span><h3>{principle.title}</h3><p>{principle.text}</p>
            </motion.li>
          ))}
        </ul>
      </section>

      <section className="band about-process-heading" data-theme="light">
        <div className="band-head"><h2>{t('about.process.title')}</h2></div>
      </section>
      <Phases />

      <section className="about-customer-section" data-theme="light" aria-labelledby="about-customer-title">
        <div className="about-customer-copy">
          <h2 id="about-customer-title">Join our happy customers.</h2>
        </div>
        <div className="about-customer-marquee" role="region" aria-label="Customer logos">
          <div className="about-customer-track">
            <ul className="about-customer-group">
              {aboutCustomerLogos.map((logo, index) => <li key={logo}>
                <Image src={`/uploads/logo-${logo}.png`} alt={`Customer logo ${index + 1}`} width={160} height={160} sizes="112px" loading="lazy" />
              </li>)}
            </ul>
            <ul className="about-customer-group" aria-hidden="true">
              {aboutCustomerLogos.map((logo) => <li key={`duplicate-${logo}`}>
                <Image src={`/uploads/logo-${logo}.png`} alt="" width={160} height={160} sizes="112px" loading="lazy" />
              </li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
