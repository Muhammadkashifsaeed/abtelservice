'use client';

import { useText } from '@/lib/site';
import { PageHero, ArrowLink } from '@/components/ui';

export default function WorkClient() {
  const t = useText();
  const { projects } = require('@/lib/site.json');
  
  return (
    <>
      <PageHero title={t('work.hero.title')} text={t('work.hero.text')} />
      <div className="work-grid" data-theme="light">
        {projects.map((p) => (
          <article key={p.id}>
            {p.image && <span className="cover notch"><img src={p.image} alt="" loading="lazy" /></span>}
            <h2>{p.title}</h2>
            <div>
              <p className="muted">{p.category}</p>
              <p>{p.description}</p>
              {p.link_url && <ArrowLink href={p.link_url}>{t('work.visit')}</ArrowLink>}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
