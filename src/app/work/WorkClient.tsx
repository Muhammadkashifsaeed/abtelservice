'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ClipboardCheck, FileCheck2, ShieldCheck } from 'lucide-react';
import { Divider } from '@/components/ui';
import { capabilities } from '@/components/home/home-content';

const publicationChecks = [
  { icon: ClipboardCheck, title: 'Scope and ACS role', text: 'What was delivered, under which contract or work package, and which responsibilities belonged to ACS.' },
  { icon: FileCheck2, title: 'Traceable evidence', text: 'Approved records that support the stated environment, process, deliverables and outcomes.' },
  { icon: ShieldCheck, title: 'Publication approval', text: 'Customer permission, redaction review and confirmation that no sensitive site or system details are exposed.' },
];

export default function WorkClient() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section className="work-page-hero dark" data-theme="dark" aria-labelledby="work-page-title">
        <div className="work-page-copy">
          <span className="service-eyebrow">ACS / PROJECT EXPERIENCE</span>
          <motion.h1 id="work-page-title" initial={reduceMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            Infrastructure Delivery, Backed by Evidence
          </motion.h1>
        </div>
        <motion.div className="work-page-aside" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.2, duration: 0.6 }}>
          <p>Project records belong here only when ACS’s role, scope, supporting evidence and permission to publish have been verified.</p>
          <span><b>Publication status</b> Experience evidence required</span>
        </motion.div>
        <Divider at="72%" />
      </section>

      <section className="phase6-work-status" data-theme="light" aria-labelledby="work-status-title">
        <div className="phase6-section-heading">
          <span className="phase6-kicker">PROJECT RECORDS</span>
          <h2 id="work-status-title">Experience is published only after review.</h2>
          <p>No approved infrastructure case studies or capability statement were found in the current project files. This page does not present demo work, legacy creative work or individual experience as ACS-contracted infrastructure delivery.</p>
        </div>
        <div className="phase6-evidence-grid">
          {publicationChecks.map(({ icon: Icon, title, text }, index) => (
            <motion.article key={title} className="phase6-evidence-card" initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.07 }}>
              <span className="phase6-card-index">0{index + 1}</span>
              <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.article>
          ))}
        </div>
        <div className="phase6-evidence-note">
          <span className="phase6-status-dot" aria-hidden="true" />
          <p><strong>Case studies pending approved source material.</strong> Once available, each record can document the environment, objective, ACS role, scope constraints, process, deliverables, quality checks, verified outcomes and approved artifacts.</p>
        </div>
      </section>

      <section className="phase6-capability-links" data-theme="dark" aria-labelledby="work-capabilities-title">
        <div className="phase6-section-heading">
          <span className="phase6-kicker">INFRASTRUCTURE CAPABILITIES</span>
          <h2 id="work-capabilities-title">Explore the service scope.</h2>
          <p>These pages describe service areas and potential deliverables. Project references will be added separately when evidence and publication approval are available.</p>
        </div>
        <div className="phase6-service-links">
          {capabilities.map((capability) => (
            <Link href={capability.href} key={capability.number}>
              <span>{capability.number}</span><strong>{capability.title}</strong><ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="phase6-work-cta" data-theme="light">
        <div><span className="phase6-kicker">START WITH THE REQUIREMENTS</span><h2>Discuss a defined work package.</h2><p>Share the project phase, work scope, location at city or region level, schedule constraints and required handoff.</p></div>
        <Link className="button" href="/consultation">Discuss a Project <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </section>
    </>
  );
}
