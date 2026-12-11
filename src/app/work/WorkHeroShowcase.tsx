'use client';

import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import type { PointerEvent as ReactPointerEvent } from 'react';

type WorkProject = { title: string; category: string; description: string };

export default function WorkHeroShowcase({ projects }: { projects: WorkProject[] }) {
  const reduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothX = useSpring(rotateX, { stiffness: 95, damping: 22, mass: 0.8 });
  const smoothY = useSpring(rotateY, { stiffness: 95, damping: 22, mass: 0.8 });
  const [featured, ...supporting] = projects;

  function trackPointer(event: ReactPointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 7);
    rotateX.set((0.5 - (event.clientY - rect.top) / rect.height) * 5);
  }

  if (!featured) return null;

  return <div className="work-hero-showcase" aria-label={`Portfolio preview featuring ${featured.title}, ${supporting.slice(0, 2).map((project) => project.title).join(' and ')}`} onPointerMove={trackPointer} onPointerLeave={() => { rotateX.set(0); rotateY.set(0); }}>
    <div className="work-showcase-aura" aria-hidden="true" />
    <motion.div className="work-showcase-rig" style={{ rotateX: reduceMotion ? 0 : smoothX, rotateY: reduceMotion ? 0 : smoothY }}>
      <motion.article className="work-showcase-main" animate={reduceMotion ? undefined : { y: [0, -7, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
        <div className="work-showcase-toolbar"><span><i /><i /><i /></span><b>FEATURED / 01</b><span className="work-showcase-toolbar-mark">↗</span></div>
        <div className="work-showcase-screen">
          <div className="work-showcase-screen-copy"><span>{featured.category}</span><h2>{featured.title}</h2><i /><small>Experience / Interface / Engineering</small></div>
          <div className="work-showcase-art" aria-hidden="true"><i /><b /><span /><em /></div>
        </div>
        <div className="work-showcase-footer"><span>Selected project</span><span className="work-showcase-footer-line" /><span>01</span></div>
      </motion.article>
      {supporting.slice(0, 2).map((project, index) => <motion.article key={project.title} className={`work-showcase-card work-showcase-card-${index + 2}`} animate={reduceMotion ? undefined : { y: [0, index === 0 ? 8 : -6, 0] }} transition={{ duration: 6.5 + index, repeat: Infinity, ease: 'easeInOut', delay: index * 0.35 }}>
        <span className="work-showcase-card-index">0{index + 2} / SELECTED</span>
        <div className={`work-showcase-mini-art work-showcase-mini-art-${index + 2}`} aria-hidden="true"><i /><b /><span /></div>
        <span className="work-showcase-card-category">{project.category}</span>
        <h3>{project.title}</h3>
      </motion.article>)}
      <div className="work-showcase-node work-showcase-node-a" aria-hidden="true" />
      <div className="work-showcase-node work-showcase-node-b" aria-hidden="true" />
    </motion.div>
  </div>;
}
