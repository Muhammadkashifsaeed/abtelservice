'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useText } from '@/lib/site';
import { ArrowLink, Divider } from '@/components/ui';
import { Phases } from '@/components/home/Phases';

export default function AboutClient() {
  const t = useText();
  const reduceMotion = useReducedMotion();
  const visualRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: visualRef, offset: ['start end', 'end start'] });
  const visualScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.1]);
  const title = t('about.hero.title');
  const text = t('about.hero.text');

  return (
    <>
      <section className="about-hero dark" data-theme="dark" aria-labelledby="about-page-title">
        <div className="about-hero-copy">
          <motion.span className="service-eyebrow" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>ACS / ABOUT</motion.span>
          <motion.h1 id="about-page-title" initial={reduceMotion ? false : 'hidden'} animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.065, delayChildren: reduceMotion ? 0 : 0.08 } } }}>
            {title.split(' ').map((word, index) => <motion.span key={`${word}-${index}`} variants={reduceMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : { hidden: { opacity: 0, y: 26, filter: 'blur(7px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.64, ease: [0.2, 0.7, 0.1, 1] } } }}>{word}</motion.span>)}
          </motion.h1>
        </div>
        <motion.div className="about-hero-aside" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.38, duration: 0.6 }}>
          <p>{text}</p>
          <ArrowLink to="/work">Explore selected work</ArrowLink>
        </motion.div>
        <Divider at="72%" />
      </section>

      {t('about.approach.image') && <section className="about-visual" data-theme="dark" ref={visualRef} aria-label="ACS at work">
        <motion.div className="about-visual-image" style={{ scale: reduceMotion ? 1 : visualScale }}>
          <Image src={t('about.approach.image')} alt="A digital product team reviewing analytics and online performance" width={1800} height={1200} sizes="(max-width: 800px) 100vw, 92vw" priority />
        </motion.div>
        <span className="about-visual-caption">ACS / DIGITAL STUDIO</span>
      </section>}

      <section className="story dark" data-theme="dark" aria-labelledby="about-story-title">
        <div className="story-grid">
          <motion.div className="story-left" initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.65 }}>
            <span className="story-kicker">OUR STORY</span>
            <h2 id="about-story-title" className="story-heading">A trusted team of software developers, pioneering innovative technology.</h2>
          </motion.div>
          <motion.div className="story-right" initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.65, delay: 0.08 }}>
            <p className="story-intro">We are an organized team, dedicated to maximizing client ROI.</p>
            <p className="story-quote">“We help you access the developers of your choice. Our core values are principled service, client-first decisions, and thoughtful innovation in software development.”</p>
          </motion.div>
        </div>
        <div className="story-divider" aria-hidden="true"></div>
        <div className="story-stats" aria-label="ACS experience and client metrics">
          {[
            { value: '150', suffix: '+', label: 'Worldwide Clients' },
            { value: '96', suffix: '%', label: 'Client Retention' },
            { value: '10', suffix: '+', label: 'Years Experience' },
          ].map((stat, index) => <motion.div key={stat.label} className="story-stat" initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.55, delay: index * 0.1 }}>
            <strong>{stat.value}<span>{stat.suffix}</span></strong><span className="story-stat-label">{stat.label}</span>
          </motion.div>)}
        </div>
      </section>

      <section className="about-founder dark" data-theme="dark" aria-labelledby="about-founder-title">
        <motion.div className="about-founder-portrait" initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 18 }} whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }}>
          <Image src={t('about.founder.image')} alt="ACS founder" width={600} height={700} sizes="(max-width: 900px) 70vw, 36vw" loading="lazy" />
        </motion.div>
        <motion.div className="about-founder-copy" initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay: 0.08 }}>
          <span className="service-eyebrow">Leadership at ACS</span>
          <h2 id="about-founder-title">A founder-led studio.</h2>
          <span className="about-founder-role">{t('about.founder.role')}</span>
          <p>{t('about.founder.text')}</p>
          <ArrowLink to="/contact">Start a conversation</ArrowLink>
        </motion.div>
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
          {t('about.principles.items').map((principle, index) => (
            <motion.li key={principle.title} initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, delay: index * 0.08 }}>
              <Divider at="70%" /><span className="principle-index">{String(index + 1).padStart(2, '0')}</span><h3>{principle.title}</h3><p>{principle.text}</p>
            </motion.li>
          ))}
        </ul>
      </section>

      <section className="customers" data-theme="light">
        <h3 className="customers-subhead">Join our happy customers</h3>
        <div className="logo-carousel">
          <div className="logo-track">
            {[1, 2, 3, 4, 5, 6].map((n) => <img key={n} src={`/uploads/logo-${n}.png`} alt={`Customer ${n}`} loading="lazy" />)}
            {[1, 2, 3, 4, 5, 6].map((n) => <img key={`dup-${n}`} src={`/uploads/logo-${n}.png`} alt={`Customer ${n}`} loading="lazy" />)}
          </div>
        </div>
      </section>

      <section className="band about-process-heading" data-theme="light">
        <div className="band-head"><h2>{t('about.process.title')}</h2></div>
      </section>
      <Phases />
    </>
  );
}
