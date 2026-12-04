'use client';

import { useText } from '@/lib/site';
import { PageHero, ArrowLink, PostCard } from '@/components/ui';
import { formatDate } from '@/lib/utils';

function ArticleBody({ text }) {
  const blocks = [];
  for (const line of text.split('\n')) {
    const trimmed = line.trim();
    const last = blocks.at(-1);
    const bullet = trimmed.match(/^[•\-*]\s+(.*)/);
    if (!trimmed) blocks.push({ type: 'gap' });
    else if (trimmed.startsWith('## ')) blocks.push({ type: 'h2', text: trimmed.slice(3) });
    else if (bullet) {
      if (last?.type === 'ul') last.items.push(bullet[1]);
      else blocks.push({ type: 'ul', items: [bullet[1]] });
    } else if (last?.type === 'p') last.text += '\n' + trimmed;
    else blocks.push({ type: 'p', text: trimmed });
  }
  return blocks.map((b, i) => {
    if (b.type === 'h2') return <h2 key={i}>{b.text}</h2>;
    if (b.type === 'ul') return <ul key={i} className="ticks">{b.items.map((x, n) => <li key={n}>{x}</li>)}</ul>;
    return b.type === 'p' ? <p key={i}>{b.text}</p> : null;
  });
}

export default function InsightArticleClient({ post, more, body }) {
  const t = useText();

  return (
    <>
      <PageHero title={post.title}>
        <p className="byline">
          {[post.category, post.author_name, formatDate(post.published_at)].filter(Boolean).map((x) => <span key={x}>{x}</span>)}
        </p>
        <ArrowLink to="/insight" direction="left">{t('insight.back')}</ArrowLink>
      </PageHero>
      {post.cover_image && <img className="wide-image" data-theme="dark" src={post.cover_image} alt="" />}
      <article className="article" data-theme="light"><ArticleBody text={body} /></article>
      {more.length > 0 && (
        <section className="band" data-theme="light">
          <div className="band-head"><h2>{t('insight.more')}</h2></div>
          <div className="card-grid">{more.map((p) => <PostCard key={p.id} post={p} />)}</div>
        </section>
      )}
    </>
  );
}