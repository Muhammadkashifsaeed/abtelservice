'use client';

import { useText } from '@/lib/site';
import { PageHero } from '@/components/ui';
import LeadForm from '@/components/LeadForm';
import { telLink, whatsappLink } from '@/lib/utils';

function ContactDetails() {
  const t = useText();
  const { content } = require('@/lib/site.json');
  const whatsapp = whatsappLink(content);
  const phone = t('settings.phone');
  return (
    <dl className="details">
      <div><dt>{t('contact.label.email')}</dt><dd><a href={`mailto:${t('settings.email')}`}>{t('settings.email')}</a></dd></div>
      {phone && <div><dt>{t('contact.label.phone')}</dt><dd><a href={telLink(phone)}>{phone}</a></dd></div>}
      {whatsapp && <div><dt>{t('contact.label.whatsapp')}</dt><dd><a href={whatsapp} target="_blank" rel="noreferrer">{t('contact.label.whatsapp_link')}</a></dd></div>}
      {t('settings.address') && <div><dt>{t('contact.label.address')}</dt><dd>{t('settings.address')}</dd></div>}
    </dl>
  );
}

export default function ContactClient() {
  const t = useText();
  
  return (
    <>
      <PageHero title={t('contact.hero.title')} text={t('contact.hero.text')} />
      <section className="band band-split" data-theme="light">
        <div className="band-head"><ContactDetails /></div>
        <div>
          <h2 className="form-title">{t('contact.form_title')}</h2>
          <LeadForm service={t('form.service_general')} />
        </div>
      </section>
    </>
  );
}
