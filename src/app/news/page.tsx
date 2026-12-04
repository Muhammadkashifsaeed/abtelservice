import { Metadata } from 'next';
import NewsClient from './NewsClient';
import JsonLd from '@/components/JsonLd';
import { getWebPageSchema, getBreadcrumbSchema, brand } from '@/lib/structured-data';
import { getCanonicalUrl, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/news');

export const metadata: Metadata = {
  title: 'Tech News | AI Search, Core Web Vitals, SEO Updates',
  description: 'Curated industry news on AI search updates, Core Web Vitals, Google algorithm changes, and digital marketing trends. Verified sources with expert commentary.',
  openGraph: {
    title: 'Tech News | AI Search, Core Web Vitals, SEO Updates',
    description: 'Curated industry news on AI search updates, Core Web Vitals, Google algorithm changes, and digital marketing trends. Verified sources with expert commentary.',
    url: canonicalUrl,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
  images: [
      {
        url: '/uploads/contact.webp',
        width: 1200,
        height: 630,
        alt: 'Abtel Cloud Services - Industry News & Updates',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tech News | AI Search, Core Web Vitals, SEO Updates',
    description: 'Curated industry news on AI search updates, Core Web Vitals, Google algorithm changes, and digital marketing trends. Verified sources with expert commentary.',
    images: ['/uploads/contact.webp'],
  },
  alternates: {
    canonical: canonicalUrl,
  },
};

export default function News() {
  return (
    <>
      <JsonLd data={getWebPageSchema({ title: 'Tech News | AI Search, Core Web Vitals, SEO Updates', description: 'Curated industry news on AI search updates, Core Web Vitals, Google algorithm changes, and digital marketing trends. Verified sources with expert commentary.', url: canonicalUrl })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'News', url: canonicalUrl }])} />
      <NewsClient />
    </>
  );
}
