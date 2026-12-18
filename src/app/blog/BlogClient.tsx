'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Search } from 'lucide-react';
import { Divider } from '@/components/ui';
import { getReadingTime, technicalArticles } from './technical-articles';

const topics = ['All topics', ...technicalArticles.map((article) => article.category)];
const relatedCapabilities = Array.from(
  new Map(technicalArticles.map((article) => [article.capability.href, article.capability])).values(),
);

export default function BlogClient() {
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState('');
  const [activeTopic, setActiveTopic] = useState('All topics');
  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return technicalArticles.filter((article) => {
      const matchesTopic = activeTopic === 'All topics' || article.category === activeTopic;
      const matchesQuery = !normalizedQuery || `${article.title} ${article.summary} ${article.category}`.toLowerCase().includes(normalizedQuery);
      return matchesTopic && matchesQuery;
    });
  }, [activeTopic, query]);

  return (
    <main className="insights-page">
      <section className="insights-hero dark" data-theme="dark" aria-labelledby="insights-title">
        <div className="insights-hero-copy">
          <span className="insights-eyebrow">ACS / TECHNICAL RESOURCES</span>
          <motion.h1 id="insights-title" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>Insights for Infrastructure Delivery Teams</motion.h1>
          <p>Practical guidance on automation, deployment readiness, network standards, operational visibility and technical turnover.</p>
          <span className="insights-draft-note">Six technical resources · Editorial review pending before publication</span>
        </div>
        <motion.div className="insights-ledger" aria-label="Infrastructure delivery readiness illustration" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : .16, duration: .55 }}>
          <div className="insights-ledger-head"><span><i /><i /><i /></span><b>DELIVERY / READINESS</b><span>ACS</span></div>
          <div className="insights-ledger-body">
            <div className="insights-ledger-title"><small>WORK PACKAGE REVIEW</small><strong>Ready for<br />verification</strong></div>
            <div className="insights-ledger-graphic"><div className="insights-ledger-ring"><span>QC</span></div><i className="ledger-node ledger-node-a" /><i className="ledger-node ledger-node-b" /><i className="ledger-node ledger-node-c" /></div>
          </div>
          <div className="insights-ledger-rows"><span><i /> Scope & authorization</span><b>01</b><span><i /> Equipment & records</span><b>02</b><span><i /> Validation & handoff</span><b>03</b></div>
        </motion.div>
        <Divider at="72%" />
      </section>

      <section className="insights-featured" data-theme="light" aria-labelledby="featured-title">
        <div className="insights-section-label"><span>FEATURED RESOURCE</span><span>01 / 06</span></div>
        <div className="insights-featured-layout">
          <div className="insights-featured-art" aria-hidden="true"><span>PRE-DEPLOYMENT</span><div className="featured-checks"><i /><i /><i /><i /></div><b>READINESS<br />REVIEW</b><small>scope · records · owners</small></div>
          <div className="insights-featured-copy">
            <span className="insights-category">{technicalArticles[0].category}</span>
            <h2 id="featured-title"><Link href={`/blog/${technicalArticles[0].slug}`}>{technicalArticles[0].title}</Link></h2>
            <p>{technicalArticles[0].summary}</p>
            <div className="insights-card-meta"><span>{getReadingTime(technicalArticles[0])} min read</span><span>Publication date pending approval</span></div>
            <Link className="insights-text-link" href={`/blog/${technicalArticles[0].slug}`}>Read the readiness guide <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="insights-download-note"><strong>Practical download</strong><span>Use the ACS deployment readiness checklist as a working aid, then adapt it to client procedures and the approved work package.</span><a href="/resources/acs-data-center-deployment-readiness-checklist.md" download>Download checklist <ArrowUpRight size={15} aria-hidden="true" /></a></div>
      </section>

      <section className="insights-library" data-theme="light" aria-labelledby="library-title">
        <div className="insights-library-heading">
          <div><span className="insights-eyebrow-light">TECHNICAL LIBRARY</span><h2 id="library-title">Guidance for the work in front of you.</h2><p>Original working drafts for infrastructure, network and platform teams. Author, technical reviewer and publication date are pending approval.</p></div>
          <label className="insights-search"><span className="visually-hidden">Search technical resources</span><Search size={18} aria-hidden="true" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search technical resources" /></label>
        </div>
        <div className="insights-filters" role="group" aria-label="Filter resources by topic">
          {topics.map((topic) => <button type="button" key={topic} aria-pressed={topic === activeTopic} onClick={() => setActiveTopic(topic)}>{topic}</button>)}
        </div>
        <p className="insights-result-count" aria-live="polite">{filteredArticles.length} {filteredArticles.length === 1 ? 'resource' : 'resources'}</p>
        {filteredArticles.length ? <div className="insights-grid">
          {filteredArticles.map((article, index) => <motion.article key={article.slug} className="insights-card" initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .42, delay: reduceMotion ? 0 : Math.min(index, 3) * .045 }}>
            <div className={`insights-card-art insights-card-art-${index % 6}`} aria-hidden="true"><span>{article.category.toUpperCase()}</span><b>{article.slug === 'monitoring-before-go-live' ? 'SIGNALS\n→ ACTION' : article.slug === 'why-infrastructure-as-code-matters-in-hybrid-data-centers' ? 'DEFINE\n→ REVIEW\n→ APPLY' : article.slug === 'network-deployment-approved-change-verification' ? 'APPROVE\n→ CHANGE\n→ VERIFY' : article.slug === 'what-successful-operational-turnover-looks-like' ? 'DELIVERY\n→ OPERATIONS' : 'RECORD\n→ VALIDATE\n→ HANDOFF'}</b><i /></div>
            <div className="insights-card-copy"><span className="insights-category">{article.category}</span><h3><Link href={`/blog/${article.slug}`}>{article.title}</Link></h3><p>{article.summary}</p><div className="insights-card-meta"><span>{getReadingTime(article)} min read</span><span>Date pending approval</span></div><Link className="insights-text-link" href={`/blog/${article.slug}`}>Read resource <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
          </motion.article>)}
        </div> : <div className="insights-empty" role="status">No technical resources match that search. Try another term or choose “All topics”.</div>}
        <div className="insights-download-row">
          <div><span className="insights-eyebrow-light">FIELD-READY DOCUMENTATION</span><h3>Checklists for clearer records and handoff.</h3><p>Three branded working aids are available to download. Adapt every item to the approved project requirements.</p></div>
          <div className="insights-resource-links">
            <a href="/resources/acs-fiber-qc-documentation-checklist.md" download>Fiber QC documentation checklist <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a href="/resources/acs-operational-turnover-checklist.md" download>Operational turnover checklist <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="insights-capabilities" data-theme="dark" aria-labelledby="insights-capabilities-title">
        <div><span className="insights-eyebrow">RELATED ACS CAPABILITIES</span><h2 id="insights-capabilities-title">Explore the delivery areas behind these resources.</h2></div>
        <div className="insights-capability-links">{relatedCapabilities.map((capability) => <Link href={capability.href} key={capability.href}>{capability.title}<ArrowUpRight size={16} aria-hidden="true" /></Link>)}</div>
        <div className="insights-related-links"><Link href="/services">All capabilities</Link><Link href="/work">Project Experience</Link><Link href="/about">About ACS</Link></div>
      </section>

      <section className="insights-editorial" data-theme="light">
        <div><span className="insights-eyebrow-light">EDITORIAL ROADMAP</span><h2>A measured publishing rhythm, subject to approval.</h2><p>Recommended for management review: publish one reviewed technical resource every four weeks, with quarterly topic planning and a named technical reviewer assigned before each release. This is a proposal, not an ACS publishing commitment.</p></div>
        <div className="insights-roadmap">{['Deployment support', 'Network automation', 'Infrastructure automation', 'Platform engineering', 'Operational readiness', 'Quality assurance'].map((topic, index) => <span key={topic}><b>0{index + 1}</b>{topic}</span>)}</div>
      </section>

      <section className="insights-archive" data-theme="light" aria-labelledby="archive-title">
        <div><span className="insights-eyebrow-light">LEGACY ARCHIVE</span><h2 id="archive-title">Earlier web and digital articles.</h2><p>Previous articles remain available at their original URLs. They are kept in a separate archive so they do not lead the infrastructure resource library.</p></div>
        <div className="insights-archive-links"><Link href="/blog/archive">Browse the legacy article archive <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
      </section>

      <section className="insights-cta" data-theme="dark">
        <div><span className="insights-eyebrow">PROJECT DISCUSSION</span><h2>Have a deployment or operational readiness question?</h2><p>Share the project phase, required work package and expected handoff. Avoid sending credentials or sensitive site details.</p></div>
        <Link className="button" href="/consultation">Discuss a Project <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </section>
    </main>
  );
}
