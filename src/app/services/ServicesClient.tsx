'use client';

import { useText } from '@/lib/site';
import { PageHero } from '@/components/ui';
import { Divider, ArrowLink } from '@/components/ui';

export default function ServicesClient() {
  const t = useText();
  const { services } = require('@/lib/site.json');
  
  return (
    <>
      <PageHero title={t('services.hero.title')} text={t('services.hero.text')} />
      <div className="service-list" data-theme="light">
        {services.map((s, i) => (
          <article key={s.id}>
            <Divider at="38%" />
            <div className="service-head">
              <span className="num">{i + 1}.0</span>
              <h2>{s.title}</h2>
            </div>
            {s.image && <span className="cover notch"><img src={s.image} alt="" loading={i ? 'lazy' : undefined} /></span>}
            <div className="service-body">
              <p>{s.intro || s.summary}</p>
              <ul className="ticks">{s.outcomes.slice(0, 3).map((o) => <li key={o}>{o}</li>)}</ul>
              <ArrowLink to={`/services/${s.slug}`}>{t('services.details')}</ArrowLink>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
