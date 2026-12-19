'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

function nextPaint(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
}

export default function HomeIntroPreloader() {
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'finished'>('visible');

  useEffect(() => {
    const root = document.documentElement;
    if (root.getAttribute('data-acs-home-intro') !== 'pending') return;

    const startedAt = performance.now();
    const minimumVisibleMs = 1800;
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

      await (document.fonts?.ready ?? Promise.resolve());
      if (cancelled || didFinish) return;

      await nextPaint();
      if (cancelled || didFinish) return;
      window.clearTimeout(failSafe);
      const remainingTime = Math.max(0, minimumVisibleMs - (performance.now() - startedAt));
      if (remainingTime > 0) {
        await new Promise((resolve) => window.setTimeout(resolve, remainingTime));
      }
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
        <Image className="acs-home-intro__favicon" src="/uploads/favinsocnss-v2.svg" width={512} height={384} alt="" priority />
      </div>
    </div>
  );
}
