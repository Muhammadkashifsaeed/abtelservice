import './globals.css';
import '@fontsource-variable/libre-franklin';
import '@fontsource/almarai';
import RootLayoutClient from './RootLayoutClient';
import JsonLd from '@/components/JsonLd';
import { getOrganizationSchema, getWebsiteSchema, brand, getLocalBusinessSchema } from '@/lib/structured-data';
import { getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'IT Services & Website Development Company | Abtel Cloud Services',
    template: '%s | Abtel Cloud Services',
  },
  description: 'San Antonio digital studio building premium websites, mobile apps, Shopify stores & custom software since 2018. 6-stage process, transparent pricing, measurable ROI. Meet the team.',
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
    description: 'San Antonio digital studio building premium websites, mobile apps, Shopify stores & custom software since 2018. 6-stage process, transparent pricing, measurable ROI. Meet the team.',
    images: [
      {
        url: '/uploads/contact.webp',
        width: 1200,
        height: 630,
        alt: 'Abtel Cloud Services - IT Services & Website Development',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IT Services & Website Development Company | Abtel Cloud Services',
    description: 'San Antonio digital studio building premium websites, mobile apps, Shopify stores & custom software since 2018. 6-stage process, transparent pricing, measurable ROI. Meet the team.',
    images: ['/uploads/contact.webp'],
    creator: '@abtelcloud',
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: '/uploads/acs_cloud_monogram_favicon.png',
    shortcut: '/uploads/acs_cloud_monogram_favicon.png',
    apple: '/uploads/acs_cloud_monogram_favicon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/uploads/acs_cloud_monogram_favicon.png" />
        <link rel="apple-touch-icon" href="/uploads/acs_cloud_monogram_favicon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#3E9ACF" />
        <meta name="robots" content="index, follow" />
        <JsonLd data={getOrganizationSchema()} />
        <JsonLd data={getWebsiteSchema()} />
        <JsonLd data={getLocalBusinessSchema()} />
      </head>
      <body suppressHydrationWarning>
        <RootLayoutClient>{children}</RootLayoutClient>
      </body>
    </html>
  );
}
