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
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </li>
      ))}
    </ol>
  );
}