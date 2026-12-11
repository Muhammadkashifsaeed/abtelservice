'use client';

import { useText } from '@/lib/site';
import { Divider, ArrowLink } from '@/components/ui';
import { motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import siteData from '@/lib/site.json';

export default function ServicesClient() {
  const t = useText();
  const { services } = siteData;
  const reduceMotion = useReducedMotion();
  const title = t('services.hero.title');
  const text = t('services.hero.text');
  
  return (
    <>
      <section className="service-index-hero dark" data-theme="dark" aria-labelledby="service-index-title">
        <div className="service-index-copy">
          <motion.span className="service-eyebrow" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>ACS / SERVICES</motion.span>
          <motion.h1 id="service-index-title" initial={reduceMotion ? false : 'hidden'} animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.075, delayChildren: reduceMotion ? 0 : 0.08 } } }}>
            {title.split(' ').map((word, index) => <motion.span key={`${word}-${index}`} variants={reduceMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : { hidden: { opacity: 0, y: 28, filter: 'blur(8px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.62, ease: [0.2, 0.7, 0.1, 1] } } }}>{word}</motion.span>)}
          </motion.h1>
          <motion.p className="lead" initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.5, duration: 0.55 }}>{text}</motion.p>
        </div>
        <motion.div className="service-index-orbit" aria-hidden="true" initial={reduceMotion ? false : { opacity: 0, scale: 0.82, rotate: -18 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.1, delay: reduceMotion ? 0 : 0.18, ease: [0.2, 0.7, 0.1, 1] }}>
          <motion.span animate={reduceMotion ? undefined : { rotate: 360 }} transition={{ duration: 38, repeat: Infinity, ease: 'linear' }} />
          <motion.span animate={reduceMotion ? undefined : { rotate: -360 }} transition={{ duration: 54, repeat: Infinity, ease: 'linear' }} />
          <b>ACS</b><i /><em />
        </motion.div>
        <div className="service-index-meta"><span>{String(services.length).padStart(2, '0')} focused disciplines</span><a href="#service-list">Explore services <span aria-hidden="true">↓</span></a></div>
        <Divider at="72%" />
      </section>
      <div className="service-list service-list-vip" data-theme="light" id="service-list">
        {services.map((s, i) => (
          <motion.article key={s.id} initial={reduceMotion ? false : { opacity: 0, y: 28 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55, delay: (i % 3) * 0.06 }}>
            <Divider at="38%" />
            <div className="service-head"><span className="service-list-index">{String(i + 1).padStart(2, '0')} / SERVICE</span>
              <h2>{s.title}</h2>
            </div>
            {(s.listing_image || s.image) && <span className="cover notch service-list-visual"><Image src={s.listing_image || s.image} alt={`${s.title} service showcase`} width={1600} height={900} sizes="(max-width: 820px) 100vw, 34vw" loading={i ? 'lazy' : 'eager'} /></span>}
            <div className="service-body">
              <p>{s.intro || s.summary}</p>
              <ul className="ticks">{s.outcomes.slice(0, 3).map((o) => <li key={o}>{o}</li>)}</ul>
              <ArrowLink to={`/services/${s.slug}`} href="" label="" direction="right">{t('services.details')}</ArrowLink>
            </div>
          </motion.article>
        ))}
      </div>
    </>
  );
}
