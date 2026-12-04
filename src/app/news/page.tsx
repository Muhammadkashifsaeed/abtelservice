import { Metadata } from 'next';
import NewsClient from './NewsClient';
import JsonLd from '@/components/JsonLd';
import { getWebPageSchema, getBreadcrumbSchema, siteUrl, brand } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: 'News',
  description: 'Updated briefs on AI search, performance, SEO, and digital growth — each with a link to the official source.',
  openGraph: {
    title: 'News | Abtel Cloud Services',
    description: 'Updated briefs on AI search, performance, SEO, and digital growth — each with a link to the official source.',
    url: `${siteUrl}/news`,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/uploads/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Abtel Cloud Services - Industry News',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'News | Abtel Cloud Services',
    description: 'Updated briefs on AI search, performance, SEO, and digital growth — each with a link to the official source.',
    images: ['/uploads/og-image.png'],
  },
  alternates: {
    canonical: `${siteUrl}/news`,
  },
};

export default function News() {
  return (
    <>
      <JsonLd data={getWebPageSchema({ title: 'News', description: 'Updated briefs on AI search, performance, SEO, and digital growth — each with a link to the official source.', url: `${siteUrl}/news` })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'News', url: `${siteUrl}/news` }])} />
      <NewsClient />
    </>
  );
}
