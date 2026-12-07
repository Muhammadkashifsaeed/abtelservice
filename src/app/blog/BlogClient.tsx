'use client';

import { useText } from '@/lib/site';
import { Divider, ArrowLink } from '@/components/ui';

export default function BlogClient() {
  const t = useText();

  return (
    <main>
      <section className="page-hero dark" data-theme="dark">
        <div className="divider" style={{ '--at': '72%' }} aria-hidden="true">
          <i></i>
          <svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true">
            <path d="M0 13.5 13.5 0" fill="none" stroke="currentColor" />
          </svg>
          <i></i>
        </div>
        <h1>{t('nav.blog')}</h1>
        <div className="page-hero-side">
          <p className="lead">Latest articles on web, apps, marketing, e-commerce, design, and integrations.</p>
        </div>
      </section>

      <section className="band" data-theme="light">
        <div className="band-head">
          <h2>Coming Soon</h2>
          <p className="muted">We're preparing fresh content for you.</p>
        </div>
        <div className="card-grid">
          <article className="card">
            <span className="cover notch">
              <span className="cover-generated">Web</span>
            </span>
            <span className="card-row">
              <h3>Web Development Insights</h3>
              <p className="muted">Modern frameworks, performance, and conversion-focused builds.</p>
            </span>
          </article>
          <article className="card">
            <span className="cover notch">
              <span className="cover-generated">Marketing</span>
            </span>
            <span className="card-row">
              <h3>Digital Marketing Strategies</h3>
              <p className="muted">SEO, paid ads, content, and growth tactics.</p>
            </span>
          </article>
          <article className="card">
            <span className="cover notch">
              <span className="cover-generated">Apps</span>
            </span>
            <span className="card-row">
              <h3>Mobile App Development</h3>
              <p className="muted">Flutter, native, and cross-platform insights.</p>
            </span>
          </article>
        </div>
      </section>

      <section className="band band-split" data-theme="light">
        <div className="band-head">
          <h2>Explore More</h2>
        </div>
        <div className="link-list">
          <a className="arrow-link" href="/insight">
            <span className="arrow-link-row">Insight Articles<svg className="arrow arrow-right" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M1.5 8h12M9 3.5 13.5 8 9 12.5" /></svg></span>
          </a>
          <a className="arrow-link" href="/news">
            <span className="arrow-link-row">Industry News<svg className="arrow arrow-right" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M1.5 8h12M9 3.5 13.5 8 9 12.5" /></svg></span>
          </a>
          <a className="arrow-link" href="/services">
            <span className="arrow-link-row">Our Services<svg className="arrow arrow-right" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M1.5 8h12M9 3.5 13.5 8 9 12.5" /></svg></span>
          </a>
        </div>
      </section>
    </main>
  );
}