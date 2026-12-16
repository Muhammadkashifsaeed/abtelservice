'use client';

import { SiteContext, site } from '@/lib/site';
import type { PropsWithChildren } from 'react';

export default function SiteProvider({ children }: PropsWithChildren) {
  return (
    <SiteContext value={site}>
      {children}
    </SiteContext>
  );
}
