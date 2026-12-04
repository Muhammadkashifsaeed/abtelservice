'use client';

import { useText } from '@/lib/site';
import { PageHero, Divider, ArrowLink } from '@/components/ui';
import { formatDate } from '@/lib/utils';

export default function NewsClient() {
  const t = useText();
  const { news } = require('@/lib/site.json');
  
  return (
    <>
      <PageHero title={t('news.hero.title')} text={t('news.hero.text')} />
      <div className="news-list" data-theme="light">
        {news.map((n) => (
          <article key={n.id}>
            <Divider at="28%" />
            <p className="muted">{n.category}{n.published_at && <><br />{formatDate(n.published_at)}</>}</p>
            <h2>{n.title}</h2>
            <div>
              <p>{n.summary}</p>
              {n.takeaway && <p><strong>{t('news.takeaway')}:</strong> {n.takeaway}</p>}
              {n.source_url && <ArrowLink href={n.source_url} label={t('news.source')}>{n.source_name || t('news.source')}</ArrowLink>}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
