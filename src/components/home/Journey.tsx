'use client';

import { Suspense, useRef, useState, useEffect } from 'react';
import type { CSSProperties } from 'react';
import { ArrowLink } from '@/components/ui';
import { useText } from '@/lib/site';
import type { SceneService } from '@/scenes/types';
import JourneyScene from '@/scenes/JourneyScene';
import { capabilities } from './home-content';

const sceneServices: SceneService[] = capabilities.map((capability) => ({
  id: capability.number,
  scene: capability.scene,
  technologies: [...capability.technologies],
}));

function CapabilityText({ index, active }: { index: number; active: boolean }) {
  const capability = capabilities[index];
  if (!capability) return null;

  return (
    <li className={active ? 'is-active' : ''}>
      <h2>{capability.title}</h2>
      <div>
        <h3>{capability.number} / 06 · Infrastructure capability</h3>
        <p>{capability.summary}</p>
        <ArrowLink to={capability.href}>Explore capability</ArrowLink>
      </div>
    </li>
  );
}

export default function Journey() {
  const t = useText();
  const section = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  const [hasWebGL, setHasWebGL] = useState(false);
  const count = sceneServices.length;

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

  if (!hasWebGL) {
    return (
      <section className="journey-plain" data-theme="light" aria-label="Infrastructure capability journey">
        <ol>{capabilities.map((_, index) => <CapabilityText key={capabilities[index]?.number} index={index} active />)}</ol>
      </section>
    );
  }

  const goTo = (index: number) => {
    const element = section.current;
    if (!element) return;
    const top = element.getBoundingClientRect().top + scrollY;
    scrollTo({
      top: top + ((element.offsetHeight - innerHeight) * index) / Math.max(count - 1, 1),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  return (
    <section className="journey" data-theme="light" ref={section} style={{ '--steps': count } as CSSProperties & { '--steps': number }} aria-label="Scroll through ACS infrastructure capabilities">
      <div className="journey-stage">
        <Suspense fallback={null}><JourneyScene services={sceneServices} accent={t('settings.accent')} sectionRef={section} onActive={setActive} /></Suspense>
        <div className="journey-shade" />
        <ol className="journey-text">{capabilities.map((capability, index) => <CapabilityText key={capability.number} index={index} active={index === active} />)}</ol>
        <div className="journey-nav" role="group" aria-label="Select a capability">
          {capabilities.map((capability, index) => (
            <button key={capability.number} type="button" aria-label={`${capability.number}: ${capability.title}`} aria-current={index === active ? 'step' : undefined} onClick={() => goTo(index)}>
              <span className="visually-hidden">{capability.title}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
