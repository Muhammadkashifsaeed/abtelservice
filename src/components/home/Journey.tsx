'use client';

import { Suspense, useRef, useState, useEffect } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { ArrowLink } from '@/components/ui';
import { useSite, useText } from '@/lib/site';
import type { SiteData } from '@/lib/site';
import JourneyScene from '@/scenes/JourneyScene';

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

function ServiceText({ service, active }: { service: SiteData['services'][number]; active: boolean }) {
  const t = useText();
  return (
    <li className={active ? 'is-active' : ''}>
      <h2>{(service.short_title || service.title).replaceAll('-', '‑')}</h2>
      <div>
        <h3>{t('home.journey.prefix')}</h3>
        <p>{service.summary}</p>
        <ArrowLink to={`/services/${service.slug}`}>{t('home.journey.link')}</ArrowLink>
      </div>
    </li>
  );
}

export default function Journey() {
  const t = useText();
  const { services } = useSite();
  const section = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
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

  if (!services.length) return null;

  if (!hasWebGL) {
    return <section className="journey-plain" data-theme="light"><ol>{services.map((s) => <ServiceText key={s.id} service={s} active />)}</ol></section>;
  }

  const goTo = (i: number) => {
    const el = section.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + ((el.offsetHeight - innerHeight) * i) / Math.max(services.length - 1, 1), behavior: 'smooth' });
  };

  return (
    <section className="journey" data-theme="light" ref={section} style={{ '--steps': services.length } as CSSProperties & { '--steps': number }}>
      <div className="journey-stage">
        <Scene><JourneyScene services={services} accent={t('settings.accent')} sectionRef={section} onActive={setActive} /></Scene>
        <div className="journey-shade" />
        <ol className="journey-text">
          {services.map((s, i) => <ServiceText key={s.id} service={s} active={i === active} />)}
        </ol>
        <div className="journey-nav">
          {services.map((s, i) => (
            <button key={s.id} type="button" aria-label={s.title} aria-current={i === active ? 'step' : undefined} onClick={() => goTo(i)}>
              <span className="visually-hidden">{s.title}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
