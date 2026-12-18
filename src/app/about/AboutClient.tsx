'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ClipboardCheck, HardHat, Layers3, Network, Workflow } from 'lucide-react';
import { Divider } from '@/components/ui';
import { capabilities } from '@/components/home/home-content';

const deliveryStages = [
  ['01', 'Scope and coordinate', 'Align stakeholders, site requirements, interfaces, work boundaries and acceptance expectations.'],
  ['02', 'Plan and prepare', 'Confirm prerequisites, access, dependencies, materials, approved procedures and readiness checks.'],
  ['03', 'Deploy and implement', 'Coordinate approved field and platform work against the agreed work package and change controls.'],
  ['04', 'Automate and standardize', 'Use reviewed, version-controlled workflows where automation is in scope and authorized.'],
  ['05', 'Validate and document', 'Record inspection and test evidence, issues, configuration changes and as-built information.'],
  ['06', 'Turn over and support', 'Prepare operational handoff, ownership boundaries and any separately agreed support arrangements.'],
];

const qualityPrinciples = [
  { title: 'Documented scope', text: 'Work boundaries, responsibilities, assumptions and acceptance criteria are established for the engagement.' },
  { title: 'Controlled change', text: 'Implementation follows the client’s approved procedures, authorization path and change controls.' },
  { title: 'Traceable validation', text: 'Checks, exceptions and supporting evidence are recorded against agreed requirements.' },
  { title: 'Useful handoff', text: 'Deliverables and operating context are prepared for the receiving team and agreed ownership model.' },
];

const engagementModels = [
  { title: 'Defined project package', text: 'A scoped work package with agreed deliverables, constraints, schedule and acceptance approach.' },
  { title: 'Time and materials', text: 'Approved resources and activities billed against agreed rates, authorization and reporting terms.' },
  { title: 'Recurring operations', text: 'Ongoing operational activities only when coverage, staffing, response expectations and responsibilities are defined in writing.' },
];

const approvalItems = [
  'Company founding date, history and approved milestones',
  'Leadership names, role descriptions, biographies and approved headshots',
  'Service geography, staffing availability and operational escalation contacts',
  'Safety program details, insurance documents and any certifications',
  'Capability statement PDF and approval to publish it',
];

export default function AboutClient() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section className="about-hero dark" data-theme="dark" aria-labelledby="about-page-title">
        <div className="about-hero-copy">
          <span className="service-eyebrow">ABOUT ACS / DELIVERY APPROACH</span>
          <motion.h1 id="about-page-title" initial={reduceMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            Built for Technical Delivery and Operational Readiness
          </motion.h1>
        </div>
        <motion.div className="about-hero-aside" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.2, duration: 0.6 }}>
          <p>ACS combines infrastructure field knowledge, software engineering and automation to support complex delivery environments. Services and responsibilities are defined for each engagement.</p>
          <Link className="arrow-link" href="/services">Explore infrastructure capabilities <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </motion.div>
        <Divider at="72%" />
      </section>

      <section className="phase6-about-intro" data-theme="light" aria-labelledby="about-intro-title">
        <div className="phase6-about-intro-copy">
          <span className="phase6-kicker">COMPANY OVERVIEW</span>
          <h2 id="about-intro-title">Infrastructure delivery connected to software, process and handoff.</h2>
          <p>ACS’s website positioning brings data center deployment, network infrastructure, infrastructure automation, platform engineering, observability and technical validation into one delivery conversation. The actual scope, staffing and operating responsibility for each engagement must be agreed with the client.</p>
        </div>
        <div className="phase6-mission-grid">
          <article><Network size={22} aria-hidden="true" /><span>MISSION</span><h3>Make complex technical work clear, coordinated and verifiable.</h3><p>Bring scope, people, infrastructure and software workflows together around an agreed delivery objective.</p></article>
          <article><Workflow size={22} aria-hidden="true" /><span>VISION</span><h3>Support infrastructure teams from deployment through operational readiness.</h3><p>Connect implementation with automation, validation and a useful transition to the teams who operate the environment.</p></article>
        </div>
      </section>

      <section className="phase6-history" data-theme="dark" aria-labelledby="about-history-title">
        <div><span className="phase6-kicker">COMPANY HISTORY</span><h2 id="about-history-title">The company story needs verified source material.</h2></div>
        <div className="phase6-history-note"><span className="phase6-status-dot" aria-hidden="true" /><p>Founding date, milestones, prior work and organizational history are not published here because verified, approved details were not available in the project files. Management can provide the approved timeline for a later content update.</p></div>
      </section>

      <section className="phase6-delivery" data-theme="light" aria-labelledby="about-delivery-title">
        <div className="phase6-section-heading">
          <span className="phase6-kicker">DELIVERY MODEL</span>
          <h2 id="about-delivery-title">A connected path from scope to operational handoff.</h2>
          <p>These stages describe a planning framework. The contracted services, procedures, acceptance criteria and support scope depend on the project agreement.</p>
        </div>
        <ol className="phase6-delivery-list">
          {deliveryStages.map(([number, title, description], index) => (
            <motion.li key={number} initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.05 }}>
              <span>{number}</span><div><h3>{title}</h3><p>{description}</p></div>
            </motion.li>
          ))}
        </ol>
      </section>

      <section className="phase6-quality" data-theme="dark" aria-labelledby="about-quality-title">
        <div className="phase6-section-heading">
          <span className="phase6-kicker">QUALITY AND ACCOUNTABILITY</span>
          <h2 id="about-quality-title">Make delivery reviewable at every stage.</h2>
          <p>Project-specific plans, client standards and assigned responsibilities govern execution.</p>
        </div>
        <div className="phase6-quality-grid">
          {qualityPrinciples.map((item, index) => <article key={item.title}><span>0{index + 1}</span><ClipboardCheck size={20} aria-hidden="true" /><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </div>
        <div className="phase6-safety-note"><HardHat size={21} aria-hidden="true" /><p><strong>Safety and site requirements:</strong> Work must follow applicable site rules, required authorizations, client procedures and project-specific coordination. No particular safety certification, insurance coverage or formal program is represented on this page.</p></div>
      </section>

      <section className="phase6-engagements" data-theme="light" aria-labelledby="about-engagement-title">
        <div className="phase6-section-heading"><span className="phase6-kicker">ENGAGEMENT TYPES</span><h2 id="about-engagement-title">Choose a commercial model after scope is clear.</h2><p>Availability, personnel, coverage, responsibilities and commercial terms require management confirmation and a written agreement.</p></div>
        <div className="phase6-engagement-grid">{engagementModels.map((model, index) => <article key={model.title}><span>0{index + 1}</span><Layers3 size={21} aria-hidden="true" /><h3>{model.title}</h3><p>{model.text}</p></article>)}</div>
      </section>

      <section className="phase6-accountability" data-theme="dark" aria-labelledby="about-accountability-title">
        <div className="phase6-section-heading"><span className="phase6-kicker">LEADERSHIP AND OPERATIONS</span><h2 id="about-accountability-title">Named accountability belongs in the approved company profile.</h2><p>No leadership names, qualifications, staffing levels, service geography, response hours or escalation contacts were verified in the project files. These details must be supplied and approved before publication.</p></div>
        <div className="phase6-role-grid">
          {['Company leadership', 'Technical accountability', 'Service coordination'].map((role) => <article key={role}><span>MANAGEMENT INPUT REQUIRED</span><h3>{role}</h3><p>Approved name, responsibilities and contact path to be provided.</p></article>)}
        </div>
      </section>

      <section className="phase6-approval" data-theme="light" aria-labelledby="about-approval-title">
        <div><span className="phase6-kicker">CONTENT TO COMPLETE</span><h2 id="about-approval-title">Company information awaiting management review.</h2><p>A capability statement download is not shown because no approved PDF was found. Provide the final approved document before adding a download link.</p></div>
        <ul>{approvalItems.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <section className="phase6-about-cta" data-theme="dark">
        <div><span className="phase6-kicker">DEFINE THE WORK TOGETHER</span><h2>Bring the delivery requirements into focus.</h2><p>Share the project phase, required work packages, site city or region and expected handoff. Avoid sending credentials or sensitive site details.</p></div>
        <Link className="button" href="/consultation">Discuss a Project <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </section>

      <section className="phase6-about-services" data-theme="light" aria-label="Related infrastructure services">
        <span className="phase6-kicker">RELATED CAPABILITIES</span>
        <div>{capabilities.map((capability) => <Link href={capability.href} key={capability.number}><span>{capability.number}</span>{capability.title}<ArrowUpRight size={16} aria-hidden="true" /></Link>)}</div>
      </section>
    </>
  );
}
