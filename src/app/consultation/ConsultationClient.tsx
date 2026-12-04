'use client';

import { useText } from '@/lib/site';
import { PageHero } from '@/components/ui';
import LeadForm from '@/components/LeadForm';

export default function ConsultationClient() {
  const t = useText();
  
  return (
    <>
      <PageHero title={t('consultation.hero.title')} text={t('consultation.hero.text')} />
      <section className="band band-split" data-theme="light">
        <div className="band-head">
          <h2>{t('consultation.benefits_title')}</h2>
          <ul className="ticks">{t('consultation.benefits').map((b, i) => <li key={i}>{b.text}</li>)}</ul>
        </div>
        <div>
          <h2 className="form-title">{t('consultation.form_title')}</h2>
          <LeadForm service={t('nav.consultation')} />
        </div>
      </section>
    </>
  );
}
