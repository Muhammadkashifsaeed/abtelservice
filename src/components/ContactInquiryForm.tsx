'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import siteData from '@/lib/site.json';
import { buildInquiryMailto, getInquirySource } from '@/lib/inquiry-mailto';

const recipient = siteData.content['settings.email'];

export default function ContactInquiryForm() {
  const [prepared, setPrepared] = useState(false);
  const [isPreparing, setIsPreparing] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPreparing) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const value = (name: string) => String(values.get(name) ?? '').trim();
    const lines = [
      `Name: ${value('name')}`,
      `Company: ${value('company') || 'Not provided'}`,
      `Role: ${value('role') || 'Not provided'}`,
      `Business email: ${value('email')}`,
      `Phone: ${value('phone') || 'Not provided'}`,
      `Subject: ${value('subject')}`,
      '',
      'Message:',
      value('message'),
      '',
      `Source page: ${getInquirySource()}`,
      `Prepared at: ${new Date().toISOString()}`,
    ];
    setIsPreparing(true);
    window.location.href = buildInquiryMailto(recipient, '[ACS] General Inquiry', lines.join('\n'));
    setPrepared(true);
    window.setTimeout(() => setIsPreparing(false), 1800);
  }

  return (
    <form className="phase8-form phase8-contact-form" onSubmit={submit}>
      <div className="phase8-form-heading"><span className="phase8-form-kicker">GENERAL CONTACT</span><p>Fields marked <b aria-label="required">*</b> are required.</p></div>
      <div className="phase8-field-grid">
        <div className="field"><label htmlFor="contact-name">Full name <span>*</span></label><input id="contact-name" name="name" autoComplete="name" maxLength={120} required /></div>
        <div className="field"><label htmlFor="contact-company">Company</label><input id="contact-company" name="company" autoComplete="organization" maxLength={160} /></div>
        <div className="field"><label htmlFor="contact-email">Business email <span>*</span></label><input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required /></div>
        <div className="field"><label htmlFor="contact-role">Role <small>Optional</small></label><input id="contact-role" name="role" autoComplete="organization-title" maxLength={120} /></div>
        <div className="field"><label htmlFor="contact-phone">Phone number <small>Optional</small></label><input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} /></div>
        <div className="field"><label htmlFor="contact-subject">Inquiry subject <span>*</span></label><input id="contact-subject" name="subject" maxLength={140} required /></div>
        <div className="field phase8-field-full"><label htmlFor="contact-message">Message <span>*</span></label><textarea id="contact-message" name="message" rows={4} maxLength={1800} required placeholder="How can ACS help?" /></div>
      </div>
      <p className="phase8-privacy-note">Please do not include passwords, credentials, sensitive facility details or confidential network information. See our <Link href="/privacy-policy">Privacy Policy</Link>.</p>
      <button className="button" type="submit" disabled={isPreparing}>{isPreparing ? 'Preparing email…' : 'Prepare General Inquiry'}</button>
      <p className="phase8-submit-status" role="status" aria-live="polite">
        {prepared && <>Your email app should open with a prepared message to <a href={`mailto:${recipient}`}>{recipient}</a>. It has not been sent until you press Send. If no email app opens, contact ACS at the address above and include your message.</>}
      </p>
    </form>
  );
}
