'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import siteData from '@/lib/site.json';
import { capabilities } from '@/components/home/home-content';
import { buildInquiryMailto, getInquirySource } from '@/lib/inquiry-mailto';

const recipient = siteData.content['settings.email'];
const projectTypes = ['New Build', 'Expansion', 'Retrofit', 'Migration', 'Operations'];
const projectPhases = ['Design', 'Build', 'Deployment', 'Turn-Up', 'Live Operations'];
const engagementTypes = ['Defined Project Package', 'Time-and-Materials Support', 'Recurring Managed Operations'];

export default function ProjectInquiryForm() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectionError, setSelectionError] = useState(false);
  const [prepared, setPrepared] = useState(false);
  const [isPreparing, setIsPreparing] = useState(false);
  const serviceFieldset = useRef<HTMLFieldSetElement>(null);

  useEffect(() => {
    const requestedSlug = new URLSearchParams(window.location.search).get('service');
    const selectedCapability = capabilities.find((capability) => capability.href === `/services/${requestedSlug}`);
    if (!selectedCapability) return;
    const frame = window.requestAnimationFrame(() => setSelectedServices([selectedCapability.title]));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function toggleService(title: string) {
    setSelectedServices((current) => current.includes(title) ? current.filter((item) => item !== title) : [...current, title]);
    setSelectionError(false);
    setPrepared(false);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPreparing) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (selectedServices.length === 0) {
      setSelectionError(true);
      serviceFieldset.current?.focus();
      return;
    }
    const values = new FormData(form);
    const value = (name: string) => String(values.get(name) ?? '').trim();
    const lines = [
      `Full name: ${value('name')}`,
      `Company: ${value('company')}`,
      `Role / job title: ${value('role') || 'Not provided'}`,
      `Business email: ${value('email')}`,
      `Phone: ${value('phone') || 'Not provided'}`,
      '',
      `Project type: ${value('projectType')}`,
      `Services required: ${selectedServices.join('; ')}`,
      `Project location: ${value('location')}${value('country') ? `, ${value('country')}` : ''}`,
      `Project phase: ${value('phase')}`,
      `Target start window: ${value('startWindow') || 'Not provided'}`,
      `Relevant milestone / target date: ${value('milestoneDate') || 'Not provided'}`,
      `Preferred engagement: ${value('engagement')}`,
      '',
      'Project objectives and support required:',
      value('scope'),
      '',
      `Source page: ${getInquirySource()}`,
      `Prepared at: ${new Date().toISOString()}`,
    ];
    setIsPreparing(true);
    window.location.href = buildInquiryMailto(recipient, '[ACS] Infrastructure Project Inquiry', lines.join('\n'));
    setPrepared(true);
    window.setTimeout(() => setIsPreparing(false), 1800);
  }

  return (
    <form className="phase8-form phase8-project-form" onSubmit={submit}>
      <div className="phase8-form-heading"><span className="phase8-form-kicker">TECHNICAL PROJECT INQUIRY</span><p>Fields marked <b aria-label="required">*</b> are required.</p></div>

      <fieldset className="phase8-form-section">
        <legend><span>01</span> Contact and organization</legend>
        <div className="phase8-field-grid">
          <div className="field"><label htmlFor="project-name">Full name <span>*</span></label><input id="project-name" name="name" autoComplete="name" maxLength={120} required /></div>
          <div className="field"><label htmlFor="project-company">Company <span>*</span></label><input id="project-company" name="company" autoComplete="organization" maxLength={160} required /></div>
          <div className="field"><label htmlFor="project-role">Role / job title <small>Optional</small></label><input id="project-role" name="role" autoComplete="organization-title" maxLength={120} /></div>
          <div className="field"><label htmlFor="project-email">Business email <span>*</span></label><input id="project-email" name="email" type="email" autoComplete="email" maxLength={254} required /></div>
          <div className="field"><label htmlFor="project-phone">Phone number <small>Optional</small></label><input id="project-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} /></div>
        </div>
      </fieldset>

      <fieldset className="phase8-form-section">
        <legend><span>02</span> Project classification</legend>
        <div className="phase8-field-grid">
          <div className="field"><label htmlFor="project-type">Project type <span>*</span></label><select id="project-type" name="projectType" defaultValue="" required><option value="" disabled>Select a project type</option>{projectTypes.map((type) => <option key={type}>{type}</option>)}</select></div>
          <fieldset ref={serviceFieldset} className="phase8-services-fieldset phase8-field-full" tabIndex={-1} aria-describedby="project-services-help project-services-error" aria-invalid={selectionError}>
            <legend>Services required <span>*</span><small>Select all that apply</small></legend>
            <div className="phase8-service-options">{capabilities.map((capability) => <label className="phase8-service-option" key={capability.number}><input type="checkbox" name="services" value={capability.title} checked={selectedServices.includes(capability.title)} onChange={() => toggleService(capability.title)} /><span className="phase8-checkbox" aria-hidden="true" /><span>{capability.title}</span></label>)}</div>
            <p id="project-services-help" className="phase8-help">Choose one or more capabilities. Service scope is agreed for each engagement.</p>
            {selectionError && <p id="project-services-error" className="phase8-field-error" role="alert">Select at least one service capability.</p>}
          </fieldset>
        </div>
      </fieldset>

      <fieldset className="phase8-form-section">
        <legend><span>03</span> Project location and phase</legend>
        <div className="phase8-field-grid">
          <div className="field"><label htmlFor="project-location">Project city / region <span>*</span></label><input id="project-location" name="location" autoComplete="address-level2" maxLength={120} required placeholder="City or region only" /></div>
          <div className="field"><label htmlFor="project-country">Country <small>Optional</small></label><input id="project-country" name="country" autoComplete="country-name" maxLength={80} /></div>
          <div className="field"><label htmlFor="project-phase">Project phase <span>*</span></label><select id="project-phase" name="phase" defaultValue="" required><option value="" disabled>Select a project phase</option>{projectPhases.map((phase) => <option key={phase}>{phase}</option>)}</select></div>
        </div>
      </fieldset>

      <fieldset className="phase8-form-section">
        <legend><span>04</span> Target dates and engagement</legend>
        <div className="phase8-field-grid">
          <div className="field"><label htmlFor="project-start">Target start window <small>Optional</small></label><input id="project-start" name="startWindow" type="month" /></div>
          <div className="field"><label htmlFor="project-milestone">Relevant milestone / target date <small>Optional</small></label><input id="project-milestone" name="milestoneDate" type="date" /></div>
          <div className="field phase8-field-full"><label htmlFor="project-engagement">Preferred engagement type <span>*</span></label><select id="project-engagement" name="engagement" defaultValue="" required><option value="" disabled>Select an engagement type</option>{engagementTypes.map((type) => <option key={type}>{type}</option>)}</select><p className="phase8-help">Recurring operations are subject to management approval and confirmed delivery capacity.</p></div>
        </div>
      </fieldset>

      <fieldset className="phase8-form-section">
        <legend><span>05</span> Scope summary and requirements</legend>
        <div className="field"><label htmlFor="project-scope">Briefly describe your infrastructure project and the support you require. <span>*</span></label><textarea id="project-scope" name="scope" rows={7} maxLength={2500} required placeholder="Include objectives, work packages, technical requirements, delivery constraints, expected deliverables and schedule considerations." /><small className="phase8-help">Maximum 2,500 characters. Do not submit credentials, passwords, confidential network diagrams, restricted site information or sensitive infrastructure identifiers.</small></div>
      </fieldset>

      <p className="phase8-privacy-note">Your email application will prepare a message to ACS. It is not submitted until you press Send. Read our <Link href="/privacy-policy">Privacy Policy</Link>.</p>
      <button className="button" type="submit" disabled={isPreparing}>{isPreparing ? 'Preparing email…' : 'Prepare Project Inquiry'}</button>
      <p className="phase8-submit-status" role="status" aria-live="polite">{prepared && <>Your email app should open with a prepared project inquiry to <a href={`mailto:${recipient}`}>{recipient}</a>. It has not been sent until you press Send. If no email app opens, contact ACS at the address above and include your project details.</>}</p>
    </form>
  );
}
