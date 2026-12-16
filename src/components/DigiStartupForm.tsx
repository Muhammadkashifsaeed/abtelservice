import Script from 'next/script';

type DigiStartupFormProps = {
  formId?: string;
  formName?: string;
  height?: number;
};

export default function DigiStartupForm({
  formId = 'vFaWxIMVpKigDNEppLBr',
  formName = 'Contact Us ACS',
  height = 475,
}: DigiStartupFormProps) {
  const iframeId = `inline-${formId}`;

  return (
    <>
      <iframe
        src={`https://app.digistartup.io/widget/form/${formId}`}
        style={{ width: '100%', height: `${height}px`, border: 'none', borderRadius: '8px' }}
        id={iframeId}
        data-layout='{"id":"INLINE"}'
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name={formName}
        data-height={String(height)}
        data-layout-iframe-id={iframeId}
        data-form-id={formId}
        data-cookie-consent="true"
        data-cookie-consent-provider="auto"
        title={formName}
      />
      <Script src="https://app.digistartup.io/js/form_embed.js" strategy="afterInteractive" />
    </>
  );
}
