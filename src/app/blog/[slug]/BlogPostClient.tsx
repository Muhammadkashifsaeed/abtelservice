'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight, Check, Clock3, Download, ExternalLink } from 'lucide-react';
import { Divider } from '@/components/ui';
import { getReadingTime, getTechnicalArticle, type TechnicalArticle } from '../technical-articles';

type LegacyPost = {
  title: string;
  text: string;
  authorImage: string;
  author: string;
  date: string;
  body: string;
  image: string;
};

function TechnicalArticleView({ post }: { post: TechnicalArticle }) {
  const relatedArticles = post.related;
  const readingTime = getReadingTime(post);
  const downloads: Record<string, { href: string; title: string }> = {
    'data-center-deployment-readiness-checklist': { href: '/resources/acs-data-center-deployment-readiness-checklist.md', title: 'Data Center Deployment Readiness Checklist' },
    'fiber-qc-documentation-best-practices': { href: '/resources/acs-fiber-qc-documentation-checklist.md', title: 'Fiber QC Documentation Checklist' },
    'what-successful-operational-turnover-looks-like': { href: '/resources/acs-operational-turnover-checklist.md', title: 'Operational Turnover Checklist' },
  };
  const download = downloads[post.slug];

  return (
    <main className="technical-article-page">
      <section className="technical-article-hero dark" data-theme="dark" aria-labelledby="technical-article-title">
        <div className="technical-article-hero-copy">
          <Link className="insights-back-link" href="/blog"><ArrowLeft size={16} aria-hidden="true" /> All Insights</Link>
          <span className="insights-eyebrow">{post.category.toUpperCase()} / TECHNICAL RESOURCE</span>
          <h1 id="technical-article-title">{post.title}</h1>
          <p>{post.summary}</p>
          <div className="technical-article-meta"><span><Clock3 size={15} aria-hidden="true" /> {readingTime} min read</span><span>Publication date pending approval</span></div>
          <div className="technical-article-byline"><span>Author: pending management approval</span><span>Technical reviewer: pending assignment</span></div>
        </div>
        <div className="technical-article-hero-art" aria-hidden="true"><span>ACS / FIELD NOTES</span><div><i /><i /><i /><i /><i /><i /></div><b>REVIEW<br />VERIFY<br />HAND OFF</b></div>
        <Divider at="72%" />
      </section>

      <div className="technical-article-layout">
        <article className="technical-article-content">
          <p className="technical-article-intro">{post.summary}</p>
          {post.sections.map((section) => <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
          </section>)}

          <section className="technical-checklist" aria-labelledby="technical-checklist-title">
            <span className="insights-eyebrow-light">PRACTICAL CHECKLIST</span><h2 id="technical-checklist-title">Before you close the work package</h2>
            <ul>{post.checklist.map((item) => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul>
            {download && <a className="technical-download" href={download.href} download><Download size={17} aria-hidden="true" /> Download {download.title}</a>}
          </section>

          <section className="technical-considerations">
            <h2>Common mistakes and considerations</h2>
            <ul>{post.mistakes.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>

          <section className="technical-takeaways">
            <span className="insights-eyebrow-light">KEY TAKEAWAYS</span><h2>Keep the next step clear.</h2>
            <ul>{post.takeaways.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>

          {post.sources.length > 0 && <section className="technical-sources" aria-labelledby="technical-sources-title">
            <h2 id="technical-sources-title">References for further review</h2>
            <p>These primary references support the general guidance above. Confirm applicable standards and project requirements with the responsible technical authority.</p>
            <ul>{post.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={14} aria-hidden="true" /></a></li>)}</ul>
          </section>}

          <section className="technical-author-status"><span className="insights-eyebrow-light">EDITORIAL STATUS</span><p>This original technical draft is awaiting a named author, technical reviewer and approved publication date. Safety-related and project-specific guidance must be reviewed against the applicable client procedure before publication or use.</p></section>
        </article>

        <aside className="technical-article-sidebar" aria-label="Related ACS information">
          <span className="insights-eyebrow-light">RELATED CAPABILITY</span>
          <h2>{post.capability.title}</h2>
          <p>Service scope and responsibilities are defined for each engagement.</p>
          <Link href={post.capability.href}>Explore capability <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link href="/work">Project Experience <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link href="/about">About ACS <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </aside>
      </div>

      <section className="technical-article-cta" data-theme="dark">
        <div><span className="insights-eyebrow">DISCUSS THE REQUIREMENTS</span><h2>{post.ctaLabel}</h2><p>Share the work scope, project phase and expected handoff. Do not send credentials or sensitive site information.</p></div>
        <Link className="button" href="/consultation">Discuss a Project <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </section>

      <section className="technical-related" data-theme="light" aria-labelledby="related-articles-title">
        <span className="insights-eyebrow-light">CONTINUE READING</span><h2 id="related-articles-title">Related technical resources</h2>
        <div>{relatedArticles.map((slug) => <RelatedArticle key={slug} slug={slug} />)}</div>
      </section>
    </main>
  );
}

function RelatedArticle({ slug }: { slug: string }) {
  const article = getTechnicalArticle(slug);
  if (!article) return null;
  return <Link href={`/blog/${article.slug}`}><span>{article.category}</span><strong>{article.title}</strong><ArrowUpRight size={18} aria-hidden="true" /></Link>;
}

function LegacyArticleView({ post }: { post: LegacyPost }) {
  return (
    <main>
      <section className="page-hero dark blog-post-hero" data-theme="dark">
        <Divider at="72%" />
        <div className="page-hero-side"><span className="badge">Legacy article</span><h1>{post.title}</h1><p className="lead">{post.text}</p><div className="post-meta"><span className="author"><Image src={post.authorImage} alt="" className="author-img" width={40} height={40} /><span className="author-name">{post.author}</span></span><span className="post-date">{post.date}</span></div></div>
      </section>
      <section className="band band-split" data-theme="light"><div className="prose" dangerouslySetInnerHTML={{ __html: post.body }} /><div className="cover notch"><Image src={post.image} alt="" width={1200} height={800} sizes="(max-width: 900px) 100vw, 42vw" /></div></section>
      <section className="legacy-article-footer" data-theme="light"><p>This article is part of the legacy archive. Explore the current infrastructure resource library for technical guidance.</p><Link className="button" href="/blog">Return to Insights <ArrowUpRight size={16} aria-hidden="true" /></Link></section>
    </main>
  );
}

export default function BlogPostClient({ post }: { post: LegacyPost | TechnicalArticle }) {
  return 'sections' in post ? <TechnicalArticleView post={post} /> : <LegacyArticleView post={post} />;
}
