'use client';

import { useEffect, useRef } from 'react';
import { ArrowLink } from '@/components/ui';
import { useText } from '@/lib/site';

export default function Statement() {
  const t = useText();
  const ref = useRef<HTMLParagraphElement | null>(null);
  const words = t('home.statement.text').split(/\s+/);

  useEffect(() => {
    const el = ref.current;
    let frame = 0;
    const paint = () => {
      frame = 0;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const progress = (innerHeight * 0.88 - r.top) / (innerHeight * 0.5 + r.height * 0.4);
      const lit = Math.ceil(Math.min(Math.max(progress, 0), 1) * el.children.length);
      [...el.children].forEach((word, i) => word.classList.toggle('is-lit', i < lit));
    };
    const queue = () => { frame ||= requestAnimationFrame(paint); };
    paint();
    addEventListener('scroll', queue, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', queue);
    };
  }, [words.length]);

  return (
    <section className="statement dark" data-theme="dark" id="statement">
      <p className="eyebrow">Infrastructure delivery</p>
      <p className="statement-text" ref={ref}>{words.map((w, i) => <span key={i}>{w} </span>)}</p>
      <ArrowLink to="/services" label="Explore capabilities">Explore Capabilities</ArrowLink>
    </section>
  );
}
