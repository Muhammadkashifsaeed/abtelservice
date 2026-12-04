'use client';

import { useText } from '@/lib/site';
import { PageHero, Divider, ArrowLink } from '@/components/ui';
import LeadForm from '@/components/LeadForm';

export default function ServiceDetailClient({ service, others }) {
  const t = useText();
  const s = service;

  return (
    <>
      <PageHero title={s.title} text={s.summary}>
        <ArrowLink href="#start" direction="down">{s.cta_label || t('cta.button')}</ArrowLink>
      </PageHero>
      {s.image && <img className="wide-image" data-theme="dark" src={s.image} alt="" />}

      {s.intro && <section className="intro" data-theme="light"><p>{s.intro}</p></section>}

      {s.benefits.length > 0 && (
        <section className="band band-split" data-theme="light">
          <div className="band-head"><h2>{t('services.label.why')}</h2>{s.why && <p className="muted">{s.why}</p>}</div>
          <ul className="rows">{s.benefits.map((b) => <li key={b}><span>{b}</span></li>)}</ul>
        </section>
      )}

      {s.gallery.length > 0 && (
        <div className="gallery" data-theme="light">{s.gallery.map((src) => <span className="cover notch" key={src}><img src={src} alt="" loading="lazy" /></span>)}</div>
      )}

      <section className="two-lists dark" data-theme="dark">
        {[['outcomes', s.outcomes], ['deliverables', s.deliverables]].filter(([, items]) => items.length).map(([key, items]) => (
          <div key={key}>
            <Divider at="60%" />
            <h2>{t('services.label.' + key)}</h2>
            <ul className="ticks">{items.map((o) => <li key={o}>{o}</li>)}</ul>
          </div>
        ))}
        {s.technologies.length > 0 && (
          <div className="tech">
            <Divider at="20%" />
            <h2>{t('services.label.technologies')}</h2>
            <ul>{s.technologies.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        )}
      </section>

      <section className="band band-split" data-theme="light" id="start">
        <div className="band-head"><h2>{t('services.label.form')}</h2><p className="muted">{t('services.label.form_text')}</p></div>
        <LeadForm service={s.title} />
      </section>

      {others.length > 0 && (
        <section className="band band-split" data-theme="light">
          <div className="band-head"><h2>{t('services.label.more')}</h2></div>
          <div className="link-list">{others.map((o) => <ArrowLink key={o.id} to={'/services/' + o.slug}>{o.title}</ArrowLink>)}</div>
        </section>
      )}
    </>
  );
}