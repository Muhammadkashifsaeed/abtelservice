'use client';

import { ArrowLink, PostCard } from '@/components/ui';
import { Arrow } from '@/components/Arrow';
import { useSite, useText } from '@/lib/site';

export default function Reading() {
  const t = useText();
  const { posts } = useSite();
  return (
    <>
      {posts.length > 0 && (
        <section className="band" data-theme="light">
          <div className="band-head"><h2>{t('home.insight.title')}</h2><ArrowLink to="/blog">{t('home.insight.link')}</ArrowLink></div>
          <div className="card-grid">{posts.slice(0, 3).map((p) => <PostCard key={p.id} post={p} />)}</div>
        </section>
      )}
    </>
  );
}