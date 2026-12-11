import type { Metadata } from 'next';
import LegalDocument from '@/components/LegalDocument';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'Terms for using the Abtel Cloud Services website and information about our SMS inquiry and project update program.',
};

export default function TermsAndConditions() {
  return <LegalDocument
    title="Terms and Conditions"
    summary="The terms that apply when you visit the ACS website or contact us about our services."
    eyebrow="WEBSITE TERMS"
    overviewTitle="The essentials before you continue."
    topics={["Using the ACS website", "Written scope for client projects", "Opt-in inquiry and project SMS"]}
    relatedHref="/privacy-policy"
    relatedLabel="Read Privacy Policy"
  >
    <section>
      <h2>Using this website</h2>
      <p>By using this website, you agree to use it lawfully and not to interfere with its operation, attempt unauthorized access, or misuse its content or services. If you do not agree with these terms, please stop using the website.</p>
    </section>
    <section>
      <h2>Website information and project agreements</h2>
      <p>Website content describes ACS services for general information. It is not a quote, guarantee, or commitment to provide a particular result. A project begins only after ACS and the client agree to its scope, timing, fees, responsibilities, and other terms in a separate written proposal or agreement.</p>
    </section>
    <section>
      <h2>Content and intellectual property</h2>
      <p>Unless a page identifies another owner, the website’s text, design, graphics, and branding belong to ACS or are used with permission. You may view and share links to the website for personal or business evaluation. You may not republish, sell, or create derivative copies of website content without written permission.</p>
    </section>
    <section>
      <h2>Third-party services and links</h2>
      <p>The website may link to services operated by others, including email, WhatsApp, and social platforms. ACS does not control those services and is not responsible for their availability, content, or terms. Your use of them is governed by their own terms and privacy policies.</p>
    </section>
    <section>
      <h2>Website availability</h2>
      <p>We work to keep the website useful and available, but pages may change, be interrupted, or contain errors. Website content is provided as available. Nothing in these terms excludes rights or remedies that cannot be excluded under applicable law.</p>
    </section>
    <section>
      <h2>SMS messaging terms</h2>
      <p>The ACS messaging program sends inquiry replies and project updates to people who have opted in to receive them. Messages are sent from or to <a href="tel:+18004844204">+1 (800) 484-4204</a>. Message frequency varies based on your inquiry and project activity; there is no fixed schedule. Message and data rates may apply.</p>
      <p><strong>To stop messages, reply STOP.</strong> You will receive a confirmation and ACS will stop sending texts under that opt-in. <strong>For help, reply HELP</strong> or contact <a href="mailto:sales@abtelcloudservices.com">sales@abtelcloudservices.com</a>. Consent to receive texts is not a condition of purchasing a service. Carriers are not responsible for delayed or undelivered messages.</p>
      <p>Mobile opt-in and consent information is not shared with third parties or affiliates for their marketing or promotional purposes. See the <a href="/privacy-policy">Privacy Policy</a> for details about how contact information is handled.</p>
    </section>
    <section>
      <h2>Updates and contact</h2>
      <p>We may revise these terms by posting an updated version on this page. Continued use of the website after a change means you accept the revised website terms. Questions can be sent to <a href="mailto:sales@abtelcloudservices.com">sales@abtelcloudservices.com</a> or <a href="tel:+18004844204">+1 (800) 484-4204</a>.</p>
    </section>
  </LegalDocument>;
}
