import { Metadata } from 'next';
import InsightClient from './InsightClient';
import JsonLd from '@/components/JsonLd';
import { getWebPageSchema, getBreadcrumbSchema, brand } from '@/lib/structured-data';
import { getCanonicalUrl, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/insight');

export const metadata: Metadata = {
  title: 'Insights | SEO, AI, Web Dev & Digital Growth Articles',
  description: 'Practical articles on websites, digital marketing, apps, e-commerce, design, and integrations from the Abtel Cloud Services team.',
  openGraph: {
    title: 'Insights | SEO, AI, Web Dev & Digital Growth Articles',
    description: 'Practical articles on websites, digital marketing, apps, e-commerce, design, and integrations from the Abtel Cloud Services team.',
    url: canonicalUrl,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
  images: [
      {
        url: '/uploads/contact.webp',
        width: 1200,
        height: 630,
        alt: 'Abtel Cloud Services - Expert Insights & Articles',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Insights | SEO, AI, Web Dev & Digital Growth Articles',
    description: 'Practical articles on websites, digital marketing, apps, e-commerce, design, and integrations from the Abtel Cloud Services team.',
    images: ['/uploads/contact.webp'],
  },
  alternates: {
    canonical: canonicalUrl,
  },
};

export default function Insight() {
  return (
    <>
      <JsonLd data={getWebPageSchema({ title: 'Insights | SEO, AI, Web Dev & Digital Growth Articles', description: 'Practical articles on websites, digital marketing, apps, e-commerce, design, and integrations from the Abtel Cloud Services team.', url: canonicalUrl })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Insights', url: canonicalUrl }])} />
      <InsightClient />
    </>
  );
}
