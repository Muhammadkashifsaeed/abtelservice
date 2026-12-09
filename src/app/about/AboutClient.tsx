'use client';

import { useEffect, useRef, useState } from 'react';
import { useText } from '@/lib/site';
import { PageHero, Divider, ArrowLink } from '@/components/ui';
import { Phases } from '@/components/home/Phases';

export default function AboutClient() {
  const t = useText();
  const statsRef = useRef(null);
  const [stats, setStats] = useState([
    { value: 0, target: 150, suffix: '+' },
    { value: 0, target: 96, suffix: '%' },
    { value: 0, target: 10, suffix: '+' },
  ]);
  const targetsRef = useRef([150, 96, 10]);
  const suffixesRef = useRef(['+', '%', '+']);
  const animatedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const duration = 2000;
          const start = performance.now();
          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            setStats(
              targetsRef.current.map((target, i) => ({
                value: Math.floor(progress * target),
                target,
                suffix: suffixesRef.current[i],
              }))
            );
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );
    const el = statsRef.current;
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);
  
  return (
    <>
      <PageHero title={t('about.hero.title')} text={t('about.hero.text')} />
      {t('about.approach.image') && <img className="wide-image" data-theme="dark" src={t('about.approach.image')} alt="" />}

      <section className="story dark" data-theme="dark">
        <div className="story-grid">
          <div className="story-left">
            <span className="story-kicker">OUR STORY</span>
            <h2 className="story-heading">A Trusted Team of Software Developers, Pioneers in Innovative Technology!</h2>
          </div>
          <div className="story-right">
            <p className="story-intro">We are an ORGANIZED TEAM, dedicated to maximizing client ROI.</p>
            <p className="story-quote">“We help you access the developers of your choice. Our core values include principled service, prioritizing client benefits, and achieving innovative excellence in software development.”</p>
          </div>
        </div>
        <div className="story-divider" aria-hidden="true"></div>
        <div className="story-stats" ref={statsRef}>
          <div className="stat">
            <span className="stat-value">{stats[0].value}<span className="stat-plus">{stats[0].suffix}</span></span>
            <span className="stat-label">Worldwide Clients</span>
          </div>
          <div className="stat">
            <span className="stat-value">{stats[1].value}<span className="stat-pct">{stats[1].suffix}</span></span>
            <span className="stat-label">Client Retention</span>
          </div>
          <div className="stat">
            <span className="stat-value">{stats[2].value}<span className="stat-plus">{stats[2].suffix}</span></span>
            <span className="stat-label">Years Experience</span>
          </div>
        </div>
      </section>

      <section className="band band-split about-approach" data-theme="light">
        <div className="band-head"><h2>{t('about.approach.title')}</h2></div>
        <div className="prose">
          <p>{t('about.approach.text')}</p>
          <ArrowLink to="/work">{t('nav.work')}</ArrowLink>
        </div>
      </section>

      <section className="principles dark" data-theme="dark">
        <h2 className="display">{t('about.principles.title')}</h2>
        <ul>
          {t('about.principles.items').map((p, i) => (
            <li key={i}><Divider at="70%" /><h3>{p.title}</h3><p>{p.text}</p></li>
          ))}
        </ul>
      </section>

      <section className="customers" data-theme="light">
        <h3 className="customers-subhead">Join our 30,000 happy customers</h3>
        <div className="logo-carousel">
          <div className="logo-track">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <img key={n} src={`/uploads/logo-${n}.png`} alt={`Customer ${n}`} loading="lazy" />
            ))}
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <img key={`dup-${n}`} src={`/uploads/logo-${n}.png`} alt={`Customer ${n}`} loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      <section className="band" data-theme="light">
        <div className="band-head"><h2>{t('about.process.title')}</h2></div>
      </section>
      <Phases />
    </>
  );
}
