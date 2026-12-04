'use client';

import { Divider } from '@/components/ui';
import { useText } from '@/lib/site';

export default function Build() {
  const t = useText();
  return (
    <section className="build dark" data-theme="dark">
      <Divider at="70%" />
      <h2 className="display">{t('home.build.title')}</h2>
      <p className="lead">{t('home.build.lead')}</p>
      <div className="build-grid">
        <p className="build-note">{t('home.build.note')}</p>
        <ol>
          {t('home.build.stages').map((s, i) => (
            <li key={i}>
              <Divider at="30%" />
              <h3>{s.title}</h3>
              <span className="num">{i + 1}.0</span>
              <div>
                <h4>{s.subtitle}</h4>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}