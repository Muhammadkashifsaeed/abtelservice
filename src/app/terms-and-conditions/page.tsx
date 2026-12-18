import type { Metadata } from 'next';
import LegalDocument from '@/components/LegalDocument';
import { getPageSocialMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...getPageSocialMetadata({ title: 'Website Terms & Conditions | ACS', description: 'Terms for use of the Abtel Cloud Services website, its information, and its project inquiry channels.', pathname: '/terms-and-conditions', keywords: ['ACS website terms', 'Abtel Cloud Services terms', 'website use terms', 'project inquiry terms'] }),
};

export default function TermsAndConditions() {
  return <LegalDocument
    title="Terms & Conditions"
    summary="Terms that apply to access and use of the ACS website. Client engagements are governed by separate written agreements."
    eyebrow="WEBSITE TERMS"
    overviewTitle="Website use and project terms."
    topics={["Website access and content", "Public project inquiries", "Separate project agreements"]}
  >
    <section>
      <h2>Website purpose and permitted use</h2>
      <p>This website provides general information about Abtel Cloud Services (ACS) and its data center infrastructure and DevOps capabilities. You may browse the website and share links for lawful personal or business evaluation. You must not interfere with the website, attempt unauthorized access, misuse its forms, or use its content in a way that violates applicable law or another party’s rights.</p>
    </section>
    <section>
      <h2>Accuracy and limitations</h2>
      <p>Website material is provided for general information and may be incomplete, change over time, or contain errors. It is not professional, engineering, security, operational, or legal advice and does not constitute a quotation, offer, project commitment, or guarantee. ACS makes no blanket promise on this website regarding uptime, security, commissioning authority, service coverage, 24/7 support, or project outcomes. Nothing in these terms limits a right or responsibility that cannot lawfully be limited.</p>
    </section>
    <section>
      <h2>Project inquiries and sensitive information</h2>
      <p>Submitting an inquiry does not by itself create a client relationship, reserve capacity, or oblige either party to proceed. Contact and consultation forms prepare an email draft for you to send through your own email application. Capability pages also display an embedded third-party form. Do not send passwords, credentials, confidential network diagrams, restricted facility details, or sensitive infrastructure identifiers through public forms. Arrange an ACS-approved secure channel before sharing sensitive project material.</p>
    </section>
    <section>
      <h2>Project-specific agreements</h2>
      <p>Any client engagement must be governed by the applicable written agreement. Depending on the engagement, this may include a Statement of Work (SOW), Master Services Agreement (MSA), Service Level Agreement (SLA), data handling agreement, site safety requirements, and commercial and payment terms. The signed project documents define scope, deliverables, acceptance criteria, responsibilities, operational coverage, schedule, fees, and any service commitments. This website does not add to or replace those documents.</p>
    </section>
    <section>
      <h2>Intellectual property</h2>
      <p>Unless identified otherwise, website text, design, graphics, and ACS marks are owned by ACS or used with permission. You may view the material and share links to it. You may not reproduce, republish, sell, or adapt website material without the relevant rights holder’s permission, except where applicable law allows.</p>
    </section>
    <section>
      <h2>Third-party links and services</h2>
      <p>Pages may link to or embed services operated by third parties, including email, WhatsApp, social platforms, and the form provider used on capability pages. ACS does not control those services. Their own terms and privacy practices apply to your use of them.</p>
    </section>
    <section>
      <h2>Availability and responsibility</h2>
      <p>ACS may change, suspend, or discontinue website content or functionality. The site may occasionally be unavailable or experience technical issues. To the extent permitted by applicable law, ACS is not responsible for losses arising from reliance on general website information or temporary unavailability. This wording is subject to qualified legal review and does not exclude any responsibility that the law does not permit ACS to exclude.</p>
    </section>
    <section>
      <h2>Updates and contact</h2>
      <p>ACS may revise these website terms by posting an updated version here. The effective date and any notice approach should be confirmed by management before publication. Questions may be sent to <a href="mailto:sales@abtelcloudservices.com">sales@abtelcloudservices.com</a> or <a href="tel:+18004844204">+1 800 484 4204</a>.</p>
      <p><strong>Publication review required:</strong> ACS management and qualified legal counsel should review these terms, including the liability language, applicable law and jurisdiction, intellectual property ownership, notice process, and relationship to ACS client agreements, before publication.</p>
    </section>
  </LegalDocument>;
}
