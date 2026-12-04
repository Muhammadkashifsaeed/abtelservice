import { Metadata } from 'next';
import WorkClient from './WorkClient';
import JsonLd from '@/components/JsonLd';
import { getWebPageSchema, getBreadcrumbSchema, brand } from '@/lib/structured-data';
import { getCanonicalUrl, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/work');

export const metadata: Metadata = {
  title: 'Our Work | Web, Mobile, Shopify & AI Case Studies',
  description: 'Explore Abtel Cloud Services portfolio: custom websites, Shopify stores, Flutter apps, desktop software, AI tools, and SEO campaigns. Real results for real clients.',
  openGraph: {
    title: 'Our Work | Web, Mobile, Shopify & AI Case Studies',
    description: 'Explore Abtel Cloud Services portfolio: custom websites, Shopify stores, Flutter apps, desktop software, AI tools, and SEO campaigns. Real results for real clients.',
    url: canonicalUrl,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
  images: [
      {
        url: '/uploads/contact.webp',
        width: 1200,
        height: 630,
        alt: 'Abtel Cloud Services Portfolio - Case Studies',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Work | Web, Mobile, Shopify & AI Case Studies',
    description: 'Explore Abtel Cloud Services portfolio: custom websites, Shopify stores, Flutter apps, desktop software, AI tools, and SEO campaigns. Real results for real clients.',
    images: ['/uploads/contact.webp'],
  },
  alternates: {
    canonical: canonicalUrl,
  },
};

export default function Work() {
  return (
    <>
      <JsonLd data={getWebPageSchema({ title: 'Our Work | Web, Mobile, Shopify & AI Case Studies', description: 'Explore Abtel Cloud Services portfolio: custom websites, Shopify stores, Flutter apps, desktop software, AI tools, and SEO campaigns. Real results for real clients.', url: canonicalUrl })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Our Work', url: canonicalUrl }])} />
      <WorkClient />
    </>
  );
}
