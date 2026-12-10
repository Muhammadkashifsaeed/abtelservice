import './globals.css';
import '@fontsource-variable/libre-franklin';
import '@fontsource/almarai';
import RootLayoutClient from './RootLayoutClient';
import JsonLd from '@/components/JsonLd';
import { getOrganizationSchema, getWebsiteSchema, brand } from '@/lib/structured-data';
import { getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'IT Services & Website Development Company | ACS',
    template: '%s | ACS',
  },
  description: 'Abtel Cloud Services builds high-converting websites, mobile apps, Shopify stores, AI tools, and SEO campaigns for growing businesses.',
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
    'ACS',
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
    title: 'IT Services & Website Development Company | ACS',
    description: 'Abtel Cloud Services builds high-converting websites, mobile apps, Shopify stores, AI tools, and SEO campaigns for growing businesses.',
    images: [{ url: '/og/home.jpg', width: 1200, height: 630, alt: 'Abtel Cloud Services — technology built to move your business forward' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IT Services & Website Development Company | ACS',
    description: 'Abtel Cloud Services builds high-converting websites, mobile apps, Shopify stores, AI tools, and SEO campaigns for growing businesses.',
    images: [{ url: '/og/home.jpg', width: 1200, height: 630, alt: 'Abtel Cloud Services — technology built to move your business forward' }],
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

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#3E9ACF" />
        <JsonLd data={getOrganizationSchema()} />
        <JsonLd data={getWebsiteSchema()} />
      </head>
      <body suppressHydrationWarning>
        <RootLayoutClient>{children}</RootLayoutClient>
      </body>
    </html>
  );
}
