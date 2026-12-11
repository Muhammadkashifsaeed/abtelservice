import type { ReactNode } from 'react';

export default function LegalDocument({ title, summary, children }: { title: string; summary: string; children: ReactNode }) {
  return <main className="legal-page" data-theme="light">
    <header className="legal-hero">
      <span className="service-eyebrow">ACS / LEGAL</span>
      <h1>{title}</h1>
      <p>{summary}</p>
      <span className="legal-updated">Last updated December 11, 2026</span>
    </header>
    <article className="legal-content">{children}</article>
  </main>;
}
