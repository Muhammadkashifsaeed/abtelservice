'use client';

import { Suspense, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useText } from '@/lib/site';
import HeroScene from '@/scenes/HeroScene';

function Scene({ children }: { children: ReactNode }) {
  const [hasWebGL, setHasWebGL] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        gl?.getExtension('WEBGL_lose_context')?.loseContext();
        setHasWebGL(Boolean(gl));
      } catch {
        setHasWebGL(false);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return hasWebGL ? <Suspense fallback={null}>{children}</Suspense> : null;
}

export default function Hero() {
  const t = useText();
  return (
    <section className="hero dark" data-theme="dark">
      <Scene><HeroScene accent={t('settings.accent')} /></Scene>
      <div className="hero-shade" />
      <div className="hero-row">
        <p className="hero-brand">{t('settings.brand')}</p>
        <h1>{t('home.hero.title')}</h1>
        <div className="hero-actions">
          <Link className="button" href="/consultation">Discuss a Project <ArrowUpRight size={17} aria-hidden="true" /></Link>
          <Link className="hero-secondary" href="/services">Explore Capabilities <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="hero-foot">
        <h2>{t('home.hero.eyebrow')}</h2>
        <p>{t('home.hero.text')}</p>
      </div>
      <a className="hero-more" href="#statement" aria-label="Scroll to learn about ACS">
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 2.5v14m-5-5 5 5 5-5" />
        </svg>
      </a>
    </section>
  );
}
