import type { Metadata } from 'next';
import LegalDocument from '@/components/LegalDocument';
import { getPageSocialMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...getPageSocialMetadata({ title: 'Privacy Policy | ACS', description: 'How Abtel Cloud Services handles information submitted through its website and project inquiry forms.', pathname: '/privacy-policy', keywords: ['ACS privacy policy', 'website data privacy', 'project inquiry information', 'Abtel Cloud Services privacy'] }),
};

export default function PrivacyPolicy() {
  return <LegalDocument
    title="Privacy Policy"
    summary="How Abtel Cloud Services handles information when you visit this website or contact ACS about an infrastructure project."
    eyebrow="PRIVACY"
    overviewTitle="Your information, clearly explained."
    topics={["Information in project inquiries", "Website hosting and embedded forms", "Retention and privacy requests"]}
  >
    <section>
      <h2>Scope and information you provide</h2>
      <p>This policy describes information handled through the Abtel Cloud Services (ACS) website. Depending on the route and form, an inquiry may include your name, company, role, business email, optional phone number, project type, selected services, project location and phase, target dates, engagement preferences, and project scope or message.</p>
      <p>The contact and consultation forms on this website prepare a message in your email application addressed to ACS. The website does not transmit those form details when you press its form button; your email provider sends them only if you choose to send the prepared message. Capability detail pages also embed a DigiStartup form widget served from app.digistartup.io. Information submitted there is handled through that third-party service. ACS must confirm the form account, recipient routing, provider role, retention settings, and applicable terms before publication.</p>
    </section>
    <section>
      <h2>How information is used</h2>
      <p>ACS may use information it receives to respond to general inquiries, assess infrastructure project requirements, communicate with prospective clients, coordinate project discussions, maintain business records, and operate or protect its website and services. Website and service improvement should use inquiry data only where appropriate and after management confirms the practice.</p>
    </section>
    <section>
      <h2>Website providers, cookies, and technical information</h2>
      <p>The repository and deployment configuration identify Vercel as the website hosting platform. Hosting and security systems can process technical request information, such as network and browser details, to serve and protect the site; ACS must confirm the applicable account settings, retention and contractual processing terms. The six capability detail pages load an embedded DigiStartup form and its form script. The provider may process information entered in that widget and may use browser storage or similar technologies under its own practices. Confirm its privacy notice, cookies, routing, retention and data-processing terms before launch.</p>
      <p>No ACS analytics product, advertising pixel, or analytics tag was found in the inspected application configuration. This is a codebase inspection, not a verification of external deployment settings or third-party widget behavior. When you choose email, telephone, WhatsApp, or a social platform to contact ACS, the relevant provider handles that communication under its own terms.</p>
    </section>
    <section>
      <h2>Retention and security</h2>
      <p>ACS has not provided a confirmed retention schedule for website inquiries or project records. Management must approve the retention periods and deletion process before this policy is published. Providers may retain technical or form data under their own configured terms, which ACS must verify. No online form or communication channel can be represented as completely secure.</p>
    </section>
    <section>
      <h2>Sensitive infrastructure information</h2>
      <p><strong>Visitors should not submit passwords, credentials, confidential network diagrams, restricted facility details or sensitive infrastructure identifiers through public website forms.</strong> If sensitive project documents need to be shared, contact ACS first to agree an approved secure channel before sending them. No secure transfer channel is identified in the current website configuration.</p>
    </section>
    <section>
      <h2>Privacy questions and requests</h2>
      <p>For a privacy question or a request concerning information you provided, contact ACS at <a href="mailto:sales@abtelcloudservices.com">sales@abtelcloudservices.com</a> or <a href="tel:+18004844204">+1 800 484 4204</a>. Applicable procedures and rights depend on the facts and applicable law; ACS should have qualified counsel review its response process before publication.</p>
    </section>
    <section>
      <h2>Updates and approval status</h2>
      <p>This draft reflects the application code inspected for the current website. Before publication, ACS management must verify the actual hosting and embedded-form arrangements, email and messaging providers, cookies and tracking, retention and deletion practices, security processes, and the privacy contact details. Qualified legal counsel should review this policy for the company’s operations and applicable jurisdictions. No statement here represents a certification or legal-compliance determination.</p>
    </section>
    <section>
      <h2>Contact and location</h2>
      <p>Abtel Cloud Services (ACS) lists its contact location as San Antonio, Texas. Contact ACS at <a href="mailto:sales@abtelcloudservices.com">sales@abtelcloudservices.com</a> or <a href="tel:+18004844204">+1 800 484 4204</a>.</p>
    </section>
  </LegalDocument>;
}
