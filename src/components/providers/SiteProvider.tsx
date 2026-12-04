'use client';

import { SiteContext } from '@/lib/site';
import { site } from '@/lib/site-data';

export default function SiteProvider({ children }) {
  return (
    <SiteContext value={site}>
      {children}
    </SiteContext>
  );
}