'use client';

import Link from 'next/link';
import Script from 'next/script';
import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import siteData from '@/lib/site.json';
import { whatsappLink } from '@/lib/utils';

const details = siteData.content;
const whatsapp = whatsappLink(details);

export default function ContactClient() {
  return (
    <main className="phase8-contact-page">
      <section className="phase8-contact-intake dark" data-theme="dark" aria-labelledby="contact-page-title">
        <div className="phase8-contact-intro">
          <span className="phase8-eyebrow">ACS / CONTACT</span>
          <h1 id="contact-page-title">Let&apos;s Discuss Your Infrastructure Project</h1>
          <p>Connect with ACS to review your requirements, delivery constraints, schedule, work packages and potential engagement.</p>
          <Link className="button" href="/consultation">Discuss a Project <ArrowUpRight size={17} aria-hidden="true" /></Link>
          <div className="phase8-contact-methods" aria-label="Verified ACS contact details">
            <a href={`mailto:${details['settings.email']}`}><Mail size={17} aria-hidden="true" /><span><small>BUSINESS EMAIL</small>{details['settings.email']}</span></a>
            {whatsapp && <a href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17} aria-hidden="true" /><span><small>WHATSAPP</small>Message ACS</span></a>}
            <div><MapPin size={17} aria-hidden="true" /><span><small>OFFICE LOCATION</small>{details['settings.address']}</span></div>
          </div>
          <p className="phase8-service-area-note">Office location shown for contact reference; service coverage is confirmed per project.</p>
        </div>
        <div className="phase8-contact-form-wrap">
          <iframe
            src="https://app.digistartup.io/widget/form/vFaWxIMVpKigDNEppLBr"
            style={{ width: '100%', height: '695px', border: 'none', borderRadius: '8px' }}
            id="inline-vFaWxIMVpKigDNEppLBr"
            data-layout='{"id":"INLINE"}'
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-deactivation-value=""
            data-form-name="Contact Us ACS"
            data-height="695"
            data-layout-iframe-id="inline-vFaWxIMVpKigDNEppLBr"
            data-form-id="vFaWxIMVpKigDNEppLBr"
            data-cookie-consent="true"
            data-cookie-consent-provider="auto"
            title="Contact Us ACS"
          />
          <Script src="https://app.digistartup.io/js/form_embed.js" strategy="afterInteractive" />
          <div className="phase8-inquiry-switch"><span>Have a technical project?</span><Link href="/consultation">Use the project inquiry form <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
        </div>
      </section>
    </main>
  );
}
