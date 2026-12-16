'use client';

import { Suspense, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { ArrowLink } from '@/components/ui';
import { Arrow } from '@/components/Arrow';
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
        <a className="hero-more" href="#statement">{t('home.hero.cta')}<Arrow direction="down" /></a>
      </div>
      <div className="hero-foot">
        <h2>{t('home.hero.eyebrow')}</h2>
        <p>{t('home.hero.text')}</p>
      </div>
    </section>
  );
}
