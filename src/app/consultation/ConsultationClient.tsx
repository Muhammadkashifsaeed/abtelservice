'use client';

import Link from 'next/link';
import Script from 'next/script';
import { ArrowUpRight, CheckCircle2, Info } from 'lucide-react';
import siteData from '@/lib/site.json';
import { whatsappLink } from '@/lib/utils';

const whatsapp = whatsappLink(siteData.content);

export default function ConsultationClient() {
  return (
    <main className="phase8-project-page">
      <section className="phase8-project-hero dark" data-theme="dark" aria-labelledby="project-page-title">
        <span className="phase8-eyebrow">ACS / TECHNICAL PROJECT INQUIRY</span>
        <h1 id="project-page-title">Discuss Your Infrastructure Project</h1>
        <p>Share your project type, required capabilities, phase, location at city or region level, schedule and expected engagement. ACS can use this information to understand the scope you want to discuss.</p>
        <div className="phase8-project-hero-meta"><span><CheckCircle2 size={16} aria-hidden="true" /> Project scope and schedule</span><span><Info size={16} aria-hidden="true" /> Do not include sensitive infrastructure details</span></div>
        <a className="phase8-skip-link" href="#project-inquiry-form">Start the project inquiry <ArrowUpRight size={16} aria-hidden="true" /></a>
      </section>

      <section className="phase8-project-body" data-theme="light">
        <aside className="phase8-project-aside">
          <span className="phase8-eyebrow-light">PROJECT INTAKE</span>
          <h2>Help us understand the work package.</h2>
          <p>Use the form to describe objectives, constraints, deliverables and timing. Specific scope, availability, service coverage and responsibilities are confirmed during project review.</p>
          <div className="phase8-project-notes"><article><span>01</span><div><h3>Share only what is needed</h3><p>Use a city or region. Do not submit passwords, credentials, network diagrams, access instructions or restricted facility identifiers.</p></div></article><article><span>02</span><div><h3>Engagement is subject to review</h3><p>Recurring managed operations require management approval and confirmed delivery capacity.</p></div></article><article><span>03</span><div><h3>Prefer a direct contact?</h3><p><a href={`mailto:${siteData.content['settings.email']}`}>{siteData.content['settings.email']}</a>{whatsapp && <><br /><a href={whatsapp} target="_blank" rel="noreferrer">Message ACS on WhatsApp</a></>}</p></div></article></div>
          <Link className="phase8-policy-link" href="/privacy-policy">Review the Privacy Policy <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </aside>
        <div className="phase8-project-form-card" id="project-inquiry-form">
          <iframe
            src="https://app.digistartup.io/widget/form/wvYspF8AZAmrG8RIU9sB"
            style={{ width: '100%', height: '1966px', border: 'none', borderRadius: '8px' }}
            id="inline-wvYspF8AZAmrG8RIU9sB"
            data-layout='{"id":"INLINE"}'
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-deactivation-value=""
            data-form-name="Consultation | ACS"
            data-height="1966"
            data-layout-iframe-id="inline-wvYspF8AZAmrG8RIU9sB"
            data-form-id="wvYspF8AZAmrG8RIU9sB"
            data-cookie-consent="true"
            data-cookie-consent-provider="auto"
            title="Consultation | ACS"
          />
          <Script src="https://app.digistartup.io/js/form_embed.js" strategy="afterInteractive" />
        </div>
      </section>
    </main>
  );
}
