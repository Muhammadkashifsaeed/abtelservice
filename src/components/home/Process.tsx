'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useText } from '@/lib/site';
import TerrainScene from '@/scenes/TerrainScene';
import { Phases } from './Phases';
import { deliveryStages } from './home-content';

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

export default function Process() {
  const t = useText();
  const section = useRef<HTMLElement | null>(null);
  const wordmark = useRef<HTMLParagraphElement | null>(null);
  const phases = deliveryStages;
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
          <p className="process-word" ref={wordmark} aria-hidden="true">Infrastructure Lifecycle</p>
          <Scene><TerrainScene phases={phases} accent={t('settings.accent')} sectionRef={section} /></Scene>
          <div className="process-text">
            <p className="eyebrow">Delivery lifecycle</p>
            <h2>Plan. Deploy. Validate. Operate.</h2>
            <p>Physical delivery and DevOps workflows connect through traceable records, approved changes and operational handoff. Each phase closes against agreed quality gates.</p>
          </div>
        </div>
      </section>
      <Phases phases={phases} />
    </>
  );
}
