import './globals.css';
import '@fontsource-variable/libre-franklin';
import RootLayoutClient from './RootLayoutClient';
import JsonLd from '@/components/JsonLd';
import { getOrganizationSchema, getWebsiteSchema, siteUrl, brand } from '@/lib/structured-data';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'IT Services & Website Development Company | Abtel Cloud Services',
    template: '%s | Abtel Cloud Services',
  },
  description: 'Professional IT services and website development that turn visitors into clients. Websites, Shopify, apps, AI, SEO and desktop software. Free consultation.',
  keywords: [
    'IT services',
    'website development',
    'web design',
    'mobile app development',
    'digital marketing',
    'e-commerce development',
    'UI/UX design',
    'API integration',
    'Shopify development',
    'AI integration',
    'SEO services',
    'San Antonio web agency',
    'Abtel Cloud Services',
  ],
  authors: [{ name: 'Abtel Cloud Services', url: siteUrl }],
  creator: 'Abtel Cloud Services',
  publisher: 'Abtel Cloud Services',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: brand,
    title: 'IT Services & Website Development Company | Abtel Cloud Services',
    description: 'Professional IT services and website development that turn visitors into clients. Websites, Shopify, apps, AI, SEO and desktop software. Free consultation.',
    images: [
      {
        url: '/uploads/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Abtel Cloud Services - IT Services & Website Development',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IT Services & Website Development Company | Abtel Cloud Services',
    description: 'Professional IT services and website development that turn visitors into clients. Websites, Shopify, apps, AI, SEO and desktop software. Free consultation.',
    images: ['/uploads/og-image.png'],
    creator: '@abtelcloud',
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/uploads/acs-fav-icon.png" />
        <link rel="canonical" href={siteUrl} />
        <JsonLd data={getOrganizationSchema()} />
        <JsonLd data={getWebsiteSchema()} />
      </head>
      <body suppressHydrationWarning>
        <RootLayoutClient>{children}</RootLayoutClient>
      </body>
    </html>
  );
}
