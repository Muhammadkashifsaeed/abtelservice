'use client';

import { ArrowLink, PostCard } from '@/components/ui';
import { Arrow } from '@/components/Arrow';
import { useSite, useText } from '@/lib/site';

export default function Reading() {
  const t = useText();
  const { posts, news } = useSite();
  return (
    <>
      {posts.length > 0 && (
        <section className="band" data-theme="light">
          <div className="band-head"><h2>{t('home.insight.title')}</h2><ArrowLink to="/insight">{t('home.insight.link')}</ArrowLink></div>
          <div className="card-grid">{posts.slice(0, 3).map((p) => <PostCard key={p.id} post={p} />)}</div>
        </section>
      )}
      {news.length > 0 && (
        <section className="band band-split" data-theme="light">
          <div className="band-head"><h2>{t('home.news.title')}</h2><ArrowLink to="/news">{t('home.news.link')}</ArrowLink></div>
          <ul className="rows">
            {news.slice(0, 3).map((n) => (
              <li key={n.id}>
                <span className="muted">{n.category}</span>
                {n.source_url ? <a href={n.source_url} target="_blank" rel="noreferrer">{n.title}<Arrow direction="up" /></a> : <span>{n.title}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}