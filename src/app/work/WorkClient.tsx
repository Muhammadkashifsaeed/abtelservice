'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { useText } from '@/lib/site';
import { ArrowLink, Divider } from '@/components/ui';
import siteData from '@/lib/site.json';
import WorkHeroShowcase from './WorkHeroShowcase';

export default function WorkClient() {
  const t = useText();
  const projects = siteData.projects.filter((project) => project.is_active);
  const reduceMotion = useReducedMotion();
  const title: string = t('work.hero.title');
  const text: string = t('work.hero.text');

  return (
    <>
      <section className="work-page-hero dark" data-theme="dark" aria-labelledby="work-page-title">
        <div className="work-page-copy">
          <motion.span className="service-eyebrow" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>ACS / SELECTED WORK</motion.span>
          <motion.h1 id="work-page-title" initial={reduceMotion ? false : 'hidden'} animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.065, delayChildren: reduceMotion ? 0 : 0.08 } } }}>
            {title.split(' ').map((word, index) => <motion.span key={`${word}-${index}`} variants={reduceMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : { hidden: { opacity: 0, y: 24, filter: 'blur(7px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.62, ease: [0.2, 0.7, 0.1, 1] } } }}>{word}</motion.span>)}
          </motion.h1>
        </div>
        <div className="work-page-visual-column">
          <WorkHeroShowcase projects={projects.slice(0, 3)} />
          <motion.div className="work-page-aside" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.35, duration: 0.6 }}>
            <p>{text}</p>
          </motion.div>
        </div>
        <Divider at="72%" />
      </section>

      <section className="work-project-grid" data-theme="light" aria-label="Selected projects">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            className={`work-project-card${index === 0 ? ' work-project-featured' : ''}`}
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.62, delay: index === 0 ? 0 : (index % 2) * 0.08 }}
          >
            <div className="work-project-visual">
              {project.image && <Image src={project.image} alt={`${project.title} project preview`} width={1600} height={1000} sizes={index === 0 ? '(max-width: 900px) 100vw, 58vw' : '(max-width: 700px) 100vw, 42vw'} loading={index === 0 ? 'eager' : 'lazy'} />}
              <span className="work-project-tag">{project.category}</span>
            </div>
            <div className="work-project-copy">
              <span className="service-eyebrow">{project.category}</span>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              {project.link_url && <ArrowLink href={project.link_url}>{t('work.visit')}</ArrowLink>}
            </div>
          </motion.article>
        ))}
      </section>
    </>
  );
}
