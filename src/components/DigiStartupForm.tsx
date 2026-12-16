import Script from 'next/script';

const formId = 'vFaWxIMVpKigDNEppLBr';
const iframeId = `inline-${formId}`;

export default function DigiStartupForm() {
  return (
    <>
      <iframe
        src={`https://app.digistartup.io/widget/form/${formId}`}
        style={{ width: '100%', height: '475px', border: 'none', borderRadius: '8px' }}
        id={iframeId}
        data-layout='{"id":"INLINE"}'
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="Contact Us ACS"
        data-height="475"
        data-layout-iframe-id={iframeId}
        data-form-id={formId}
        data-cookie-consent="true"
        data-cookie-consent-provider="auto"
        title="Contact Us ACS"
      />
      <Script src="https://app.digistartup.io/js/form_embed.js" strategy="afterInteractive" />
    </>
  );
}
