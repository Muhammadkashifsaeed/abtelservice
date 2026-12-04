'use client';

import { useLayoutEffect } from 'react';
import { useSite } from '@/lib/site';
import { readableOn } from '@/lib/utils';
import SiteProvider from '@/components/providers/SiteProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function RootLayoutClient({ children }) {
  const { content } = useSite();
  const accent = content['settings.accent'];

  useLayoutEffect(() => {
    document.documentElement.style.setProperty('--accent', accent);
    document.documentElement.style.setProperty('--on-accent', readableOn(accent));
  }, [accent]);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <SiteProvider>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </SiteProvider>
  );
}
