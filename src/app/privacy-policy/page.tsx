import type { Metadata } from 'next';
import LegalDocument from '@/components/LegalDocument';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Learn what information Abtel Cloud Services collects through this website and how to contact us about your privacy.',
};

export default function PrivacyPolicy() {
  return <LegalDocument
    title="Privacy Policy"
    summary="How Abtel Cloud Services handles information when you visit our website or contact us about a project."
    eyebrow="PRIVACY"
    overviewTitle="Your information, clearly explained."
    topics={["Website forms and project inquiries", "Email, phone, WhatsApp, and text", "Inquiry replies and project update SMS"]}
    relatedHref="/terms-and-conditions"
    relatedLabel="Read Terms and Conditions"
  >
    <section>
      <h2>Who this policy covers</h2>
      <p>This policy applies to the website operated by Abtel Cloud Services (ACS) at <a href="https://www.abtelcloudservices.com">abtelcloudservices.com</a> and to information you provide when you contact us through this website. It does not describe the privacy practices of third-party websites, email providers, or messaging services linked from our pages.</p>
    </section>
    <section>
      <h2>Information you choose to provide</h2>
      <p>When you use a contact or consultation form, you may provide your name, email address, phone number, the service you are interested in, and the project details you include in your message. A phone number is optional where the form marks it as optional. The form opens your email application to send the message to ACS; the website itself does not submit that form to an ACS database.</p>
      <p>If you contact us by phone, email, WhatsApp, or text, the information in that conversation is handled by the relevant communication provider as well as by ACS when we receive it.</p>
    </section>
    <section>
      <h2>How we use information</h2>
      <ul>
        <li>To reply to your question and discuss the service or project you asked about.</li>
        <li>To coordinate an inquiry or an active project when you have asked us to do so.</li>
        <li>To operate, maintain, and protect the website and our communications.</li>
        <li>To meet legal obligations or respond to valid legal requests.</li>
      </ul>
      <p>We do not use SMS consent or opt-in information to send promotional texts. ACS text messages are limited to inquiry replies and project updates when you have agreed to receive them.</p>
    </section>
    <section>
      <h2>When information may be shared</h2>
      <p>We do not share personal information for third parties’ or affiliates’ own marketing, and mobile opt-in or consent information is not shared for promotional purposes. Information may be handled by service providers that help operate our website, email, or communications, and may be disclosed when required by law or needed to protect rights, safety, or the service. Those providers process information for the service they provide.</p>
      <p>When you follow a WhatsApp, social media, or other third-party link, that provider’s privacy terms apply to your activity there.</p>
    </section>
    <section>
      <h2>Cookies and technical information</h2>
      <p>The website code does not add advertising pixels or analytics cookies. When a browser requests a website, hosting and security infrastructure may process basic technical request information to deliver and protect the pages. Your browser may also store information according to the settings of linked third-party services.</p>
    </section>
    <section>
      <h2>Text messages</h2>
      <p>If you opt in to receive ACS text messages, we use your phone number and consent only to send inquiry replies and project updates. Message frequency varies with your inquiry or project. Message and data rates may apply. Reply <strong>STOP</strong> to opt out or <strong>HELP</strong> for assistance. Mobile opt-in and consent information is not shared for third-party marketing. See our <a href="/terms-and-conditions">Terms and Conditions</a> for the messaging terms.</p>
    </section>
    <section>
      <h2>Retention and security</h2>
      <p>We keep inquiry and project communications for as long as reasonably needed to respond, manage the work, maintain business records, and meet legal obligations. We use reasonable safeguards for information we handle, but no website, email, or storage method can be guaranteed completely secure.</p>
    </section>
    <section>
      <h2>Your choices and privacy requests</h2>
      <p>You can ask us to correct or delete information you have sent us, or ask a question about how it is used. Depending on your location and applicable law, you may have additional privacy rights. Contact <a href="mailto:sales@abtelcloudservices.com">sales@abtelcloudservices.com</a> with your request. We may need to verify your identity before acting and may retain information where the law or a legitimate business record requires it.</p>
    </section>
    <section>
      <h2>Children’s information</h2>
      <p>This website is intended for businesses and adults. We do not knowingly collect personal information from children under 13 through this website.</p>
    </section>
    <section>
      <h2>Changes and contact</h2>
      <p>We may update this policy when our website or practices change. The revised version will be posted on this page with an updated date. Questions about this policy can be sent to <a href="mailto:sales@abtelcloudservices.com">sales@abtelcloudservices.com</a> or <a href="tel:+18004844204">+1 (800) 484-4204</a>. ACS is based in San Antonio, Texas.</p>
    </section>
  </LegalDocument>;
}
