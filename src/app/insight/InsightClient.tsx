'use client';

import { useText } from '@/lib/site';
import { PageHero, PostCard } from '@/components/ui';

export default function InsightClient() {
  const t = useText();
  const { posts } = require('@/lib/site.json');
  
  return (
    <>
      <PageHero title={t('insight.hero.title')} text={t('insight.hero.text')} />
      <div className="card-grid band" data-theme="light">{posts.map((p) => <PostCard key={p.id} post={p} as="h2" />)}</div>
    </>
  );
}
