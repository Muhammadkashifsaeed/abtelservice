'use client';

import Link from 'next/link';
import { ArrowLink } from '@/components/ui';
import { Arrow } from '@/components/Arrow';
import { useSite, useText } from '@/lib/site';

export default function SelectedWork() {
  const t = useText();
  const { projects } = useSite();
  if (!projects.length) return null;
  return (
    <section className="band" data-theme="light">
      <div className="band-head"><h2>{t('home.work.title')}</h2><ArrowLink to="/work">{t('home.work.link')}</ArrowLink></div>
      <div className="work-strip">
        {projects.slice(0, 3).map((p) => (
          <Link className="card" href="/work" key={p.id}>
            <span className="cover notch">{p.image && <img src={p.image} alt="" loading="lazy" />}</span>
            <span className="card-row"><h3>{p.title}</h3><Arrow /></span>
            <span className="muted">{p.category}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}