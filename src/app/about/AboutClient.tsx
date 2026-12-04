'use client';

import { useText } from '@/lib/site';
import { PageHero, Divider, ArrowLink } from '@/components/ui';
import { Phases } from '@/components/home/Phases';

export default function AboutClient() {
  const t = useText();
  
  return (
    <>
      <PageHero title={t('about.hero.title')} text={t('about.hero.text')} />
      {t('about.approach.image') && <img className="wide-image" data-theme="dark" src={t('about.approach.image')} alt="" />}

      <section className="band band-split" data-theme="light">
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

      <section className="founder" data-theme="light">
        {t('about.founder.image') && <span className="cover notch"><img src={t('about.founder.image')} alt={t('about.founder.title')} loading="lazy" /></span>}
        <div className="prose founder-content">
          <span className="badge">{t('about.founder.role')}</span>
          <h2>{t('about.founder.title')}</h2>
          <p>{t('about.founder.text')}</p>
          <div className="founder-stats">
            <div className="stat">
              <span className="stat-value">6+</span>
              <span className="stat-label">Services</span>
            </div>
            <div className="stat">
              <span className="stat-value">100%</span>
              <span className="stat-label">Client Focus</span>
            </div>
            <div className="stat">
              <span className="stat-value">San Antonio</span>
              <span className="stat-label">Based</span>
            </div>
          </div>
          <ArrowLink to="/consultation">{t('nav.consultation')}</ArrowLink>
        </div>
      </section>

      <section className="band" data-theme="light">
        <div className="band-head"><h2>{t('about.process.title')}</h2></div>
      </section>
      <Phases />
    </>
  );
}
