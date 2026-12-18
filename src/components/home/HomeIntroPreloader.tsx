'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

function nextPaint(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
}

export default function HomeIntroPreloader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'finished'>('visible');

  useEffect(() => {
    const root = document.documentElement;
    if (root.getAttribute('data-acs-home-intro') !== 'pending') return;

    let cancelled = false;
    let didFinish = false;
    let exitTimer: number | undefined;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finish = () => {
      if (cancelled || didFinish) return;
      didFinish = true;
      root.removeAttribute('data-acs-home-intro');
      if (prefersReducedMotion) {
        setPhase('finished');
      } else {
        setPhase('exiting');
        exitTimer = window.setTimeout(() => setPhase('finished'), 1500);
      }
    };

    const failSafe = window.setTimeout(finish, 5500);
    const pageLoaded = document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise<void>((resolve) => window.addEventListener('load', () => resolve(), { once: true }));

    void (async () => {
      await pageLoaded;
      if (cancelled || didFinish) return;
      setProgress(45);

      await (document.fonts?.ready ?? Promise.resolve());
      if (cancelled || didFinish) return;
      setProgress(78);

      await nextPaint();
      if (cancelled || didFinish) return;
      setProgress(100);
      window.clearTimeout(failSafe);
      await new Promise((resolve) => window.setTimeout(resolve, 400));
      if (cancelled || didFinish) return;
      finish();
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(failSafe);
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
      if (!didFinish) root.removeAttribute('data-acs-home-intro');
    };
  }, []);

  if (phase === 'finished') return null;

  return (
    <div
      className={`acs-home-intro${phase === 'exiting' ? ' is-exiting' : ''}`}
      role="status"
      aria-label="Loading ACS homepage"
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="acs-home-intro__content">
        <Image className="acs-home-intro__favicon" src="/uploads/acs-favicon-32.png" width={32} height={32} alt="" priority />
        <div
          className="acs-home-intro__track"
          role="progressbar"
          aria-label="Homepage readiness"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
      </div>
    </div>
  );
}
