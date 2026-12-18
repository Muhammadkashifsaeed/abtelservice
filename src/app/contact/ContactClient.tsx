'use client';

import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import siteData from '@/lib/site.json';
import ContactInquiryForm from '@/components/ContactInquiryForm';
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
            <a href={`tel:${details['settings.phone'].replace(/[^+\d]/g, '')}`}><Phone size={17} aria-hidden="true" /><span><small>PHONE</small>{details['settings.phone']}</span></a>
            {whatsapp && <a href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17} aria-hidden="true" /><span><small>WHATSAPP</small>Message ACS</span></a>}
            <div><MapPin size={17} aria-hidden="true" /><span><small>OFFICE LOCATION</small>{details['settings.address']}</span></div>
          </div>
          <p className="phase8-service-area-note">Office location shown for contact reference; service coverage is confirmed per project.</p>
        </div>
        <div className="phase8-contact-form-wrap">
          <ContactInquiryForm />
          <div className="phase8-inquiry-switch"><span>Have a technical project?</span><Link href="/consultation">Use the project inquiry form <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
        </div>
      </section>
    </main>
  );
}
