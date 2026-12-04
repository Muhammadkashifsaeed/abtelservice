'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useText } from '@/lib/site';
import TerrainScene from '@/scenes/TerrainScene';
import { Phases } from './Phases';

function Scene({ children }) {
  const [hasWebGL, setHasWebGL] = useState(false);

  useEffect(() => {
    try {
      const gl = document.createElement('canvas').getContext('webgl2');
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
      setHasWebGL(Boolean(gl));
    } catch {
      setHasWebGL(false);
    }
  }, []);

  return hasWebGL ? <Suspense fallback={null}>{children}</Suspense> : null;
}

export default function Process() {
  const t = useText();
  const section = useRef(null);
  const wordmark = useRef(null);
  const phases = t('home.process.phases');
  const [hasWebGL, setHasWebGL] = useState(false);

  useEffect(() => {
    try {
      const gl = document.createElement('canvas').getContext('webgl2');
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
      setHasWebGL(Boolean(gl));
    } catch {
      setHasWebGL(false);
    }
  }, []);

  useEffect(() => {
    let frame = 0;
    const paint = () => {
      frame = 0;
      const sec = section.current;
      const wm = wordmark.current;
      if (!sec || !wm) return;
      const r = sec.getBoundingClientRect();
      const progress = Math.min(Math.max((innerHeight - r.top) / (r.height + innerHeight), 0), 1);
      const travel = wm.scrollWidth - innerWidth + innerWidth * 0.5;
      wm.style.transform = `translateX(${innerWidth * 0.4 - progress * (travel + innerWidth * 0.2)}px)`;
    };
    const queue = () => { frame ||= requestAnimationFrame(paint); };
    paint();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
    };
  }, []);

  return (
    <>
      <section className="process" data-theme="light" ref={section}>
        <div className="process-stage">
          <p className="process-word" ref={wordmark} aria-hidden="true">{t('home.process.wordmark')}</p>
          <Scene><TerrainScene phases={phases} accent={t('settings.accent')} sectionRef={section} /></Scene>
          <div className="process-text">
            <h2>{t('home.process.title')}</h2>
            <p>{t('home.process.text')}</p>
          </div>
        </div>
      </section>
      <Phases />
    </>
  );
}