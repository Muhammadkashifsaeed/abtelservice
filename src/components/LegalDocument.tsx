import type { ReactNode } from 'react';

type LegalDocumentProps = {
  title: string;
  summary: string;
  eyebrow: string;
  overviewTitle: string;
  topics: string[];
  relatedHref: string;
  relatedLabel: string;
  children: ReactNode;
};

export default function LegalDocument({ title, summary, eyebrow, overviewTitle, topics, relatedHref, relatedLabel, children }: LegalDocumentProps) {
  return <main className="legal-page" data-theme="light">
    <header className="legal-hero">
      <div className="legal-hero-inner">
        <div className="legal-hero-copy">
          <span className="service-eyebrow">ACS / {eyebrow}</span>
          <h1>{title}</h1>
          <p>{summary}</p>
          <span className="legal-updated"><span aria-hidden="true" />Last updated December 11, 2026</span>
        </div>
        <aside className="legal-hero-panel" aria-label={`${title} overview`}>
          <div className="legal-hero-panel-heading">
            <span className="legal-hero-panel-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><path d="M12 3 19 6v5c0 4.7-2.8 8-7 10-4.2-2-7-5.3-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></svg>
            </span>
            <span>AT A GLANCE</span>
          </div>
          <h2>{overviewTitle}</h2>
          <ul>
            {topics.map((topic, index) => <li key={topic}><span>{String(index + 1).padStart(2, '0')}</span>{topic}</li>)}
          </ul>
          <a className="legal-related-link" href={relatedHref}>{relatedLabel}<span aria-hidden="true">↗</span></a>
        </aside>
      </div>
    </header>
    <article className="legal-content">{children}</article>
  </main>;
}
