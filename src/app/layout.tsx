import './globals.css';
import '@fontsource-variable/libre-franklin';
import '@fontsource/almarai';
import RootLayoutClient from './RootLayoutClient';
import JsonLd from '@/components/JsonLd';
import type { ReactNode } from 'react';
import { getOrganizationSchema, getWebsiteSchema } from '@/lib/structured-data';
import { getSiteUrl, isProductionDeployment } from '@/lib/seo';
import Script from 'next/script';

const siteUrl = getSiteUrl();

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Data Center Infrastructure & DevOps | ACS', template: '%s | ACS' },
  description: 'ACS supports data center deployment, network and infrastructure automation, technical validation, platform engineering and operational handoff.',
  authors: [{ name: 'Abtel Cloud Services', url: siteUrl }],
  creator: 'Abtel Cloud Services',
  publisher: 'Abtel Cloud Services',
  robots: {
    index: isProductionDeployment(),
    follow: isProductionDeployment(),
    googleBot: {
      index: isProductionDeployment(),
      follow: isProductionDeployment(),
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/uploads/acs-favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/uploads/acs-app-icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/uploads/acs-app-icon-512.png', sizes: '512x512', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/uploads/acs-favicon-32.png',
    apple: [{ url: '/uploads/acs-apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#3E9ACF" />
        <JsonLd data={getOrganizationSchema()} />
        <JsonLd data={getWebsiteSchema()} />
        <Script id="acs-home-intro-boot" strategy="beforeInteractive">
          {`try {
            if (location.pathname === '/' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
              document.documentElement.setAttribute('data-acs-home-intro', 'pending');
              window.setTimeout(() => {
                document.documentElement.removeAttribute('data-acs-home-intro');
              }, 6000);
            }
          } catch {}`}
        </Script>
      </head>
      <body suppressHydrationWarning>
        <RootLayoutClient>{children}</RootLayoutClient>
      </body>
    </html>
  );
}
