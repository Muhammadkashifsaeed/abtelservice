'use client';

import { Divider } from '@/components/ui';
import { useText } from '@/lib/site';
import type { deliveryStages } from './home-content';

export function Phases({ phases }: { phases?: typeof deliveryStages }) {
  const t = useText();
  const items = phases ?? t('home.process.phases');
  return (
    <ol className={`phases${phases ? ' home-delivery-stages' : ''}`} data-theme="light" aria-label="Delivery lifecycle stages">
      {items.map((p, i) => (
        <li key={i}>
          <Divider at="78%" />
          <h3>{p.title}</h3>
          <p>{p.text}</p>
          {'deliverables' in p && <span className="home-delivery-deliverables">{p.deliverables}</span>}
        </li>
      ))}
    </ol>
  );
}
