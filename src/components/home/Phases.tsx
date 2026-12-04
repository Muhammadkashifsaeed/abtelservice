'use client';

import { Divider } from '@/components/ui';
import { useText } from '@/lib/site';

export function Phases() {
  const t = useText();
  return (
    <ol className="phases" data-theme="light">
      {t('home.process.phases').map((p, i) => (
        <li key={i}>
          <Divider at="78%" />
          <span className="num">{i + 1}.0</span>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </li>
      ))}
    </ol>
  );
}