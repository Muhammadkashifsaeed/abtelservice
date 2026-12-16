'use client';

import { useText } from '@/lib/site';
import { Divider, ArrowLink } from '@/components/ui';
import DigiStartupForm from '@/components/DigiStartupForm';
import { motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import siteData from '@/lib/site.json';
import ServicesHeroVisual from './ServicesHeroVisual';

export default function ServicesClient() {
  const t = useText();
  const { services } = siteData;
  const reduceMotion = useReducedMotion();
  const title = t('services.hero.title');
  const text = t('services.hero.text');
  const titleWords = title.split(' ');
  const titleLines = [titleWords[0], titleWords.slice(1).join(' ')];
  
  return (
    <>
      <section className="service-index-hero dark" data-theme="dark" aria-labelledby="service-index-title">
        <div className="service-index-copy">
          <motion.h1 id="service-index-title" initial={reduceMotion ? false : 'hidden'} animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.075, delayChildren: reduceMotion ? 0 : 0.08 } } }}>
            {titleLines.map((line, index) => <motion.span className="service-index-title-line" key={`${line}-${index}`} aria-hidden="true" variants={reduceMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : { hidden: { opacity: 0, y: 28, filter: 'blur(8px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.62, ease: [0.2, 0.7, 0.1, 1] } } }}>{line}</motion.span>)}
            <span className="visually-hidden">{title}</span>
          </motion.h1>
          <motion.p className="lead" initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.5, duration: 0.55 }}>{text}</motion.p>
        </div>
        <ServicesHeroVisual />
        <div className="service-index-meta"><a href="#service-list">Explore services <span aria-hidden="true">&#8595;</span></a></div>
        <Divider at="72%" />
      </section>
      <div className="service-list service-list-vip" data-theme="light" id="service-list">
        {services.map((s, i) => (
          <motion.article key={s.id} initial={reduceMotion ? false : { opacity: 0, y: 28 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55, delay: (i % 3) * 0.06 }}>
            <Divider at="38%" />
            <div className="service-head">
              <h2><Link href={`/services/${s.slug}`} className="service-title-link">{s.title}</Link></h2>
            </div>
            {(s.listing_image || s.image) && <Link className="cover notch service-list-visual" href={`/services/${s.slug}`} aria-label={`View ${s.title} service details`}><Image src={s.listing_image || s.image} alt="" width={1600} height={900} sizes="(max-width: 820px) 100vw, 34vw" loading={i ? 'lazy' : 'eager'} /></Link>}
            <div className="service-body">
              {'intro' in s && typeof s.intro === 'string' && s.intro && <p>{s.intro}</p>}
              <ul className="ticks">{s.outcomes.slice(0, 3).map((o) => <li key={o}>{o}</li>)}</ul>
              <ArrowLink to={`/services/${s.slug}`} href="" label="" direction="right">{t('services.details')}</ArrowLink>
            </div>
          </motion.article>
        ))}
      </div>
      <section className="band band-split" data-theme="light">
        <div className="band-head">
          <h2>{t('services.label.form')}</h2>
          <p>{t('services.label.form_text')}</p>
        </div>
        <DigiStartupForm formId="wvYspF8AZAmrG8RIU9sB" formName="Services | ACS" height={489} />
      </section>
    </>
  );
}
