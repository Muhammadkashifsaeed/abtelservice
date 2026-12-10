import { Metadata } from 'next';
import WorkClient from './WorkClient';
import JsonLd from '@/components/JsonLd';
import { getWebPageSchema, getBreadcrumbSchema, brand } from '@/lib/structured-data';
import { getCanonicalUrl, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/work');

export const metadata: Metadata = {
  title: 'Our Work | Web, Mobile, Shopify & AI Case Studies',
  description: 'Explore Abtel Cloud Services portfolio: custom websites, Shopify storefronts, mobile apps, desktop software, AI tools, and SEO campaigns.',
  openGraph: {
    title: 'Our Work | Web, Mobile, Shopify & AI Case Studies',
    description: 'Explore Abtel Cloud Services portfolio: custom websites, Shopify storefronts, mobile apps, desktop software, AI tools, and SEO campaigns.',
    url: canonicalUrl,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/uploads/acs-app-icon-512.png', width: 512, height: 512, alt: 'Abtel Cloud Services logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Work | Web, Mobile, Shopify & AI Case Studies',
    description: 'Explore Abtel Cloud Services portfolio: custom websites, Shopify storefronts, mobile apps, desktop software, AI tools, and SEO campaigns.',
    images: [{ url: '/uploads/acs-app-icon-512.png', width: 512, height: 512, alt: 'Abtel Cloud Services logo' }],
  },
  alternates: {
    canonical: canonicalUrl,
  },
};

export default function Work() {
  return (
    <>
      <JsonLd data={getWebPageSchema({ title: 'Our Work | Web, Mobile, Shopify & AI Case Studies', description: 'Explore Abtel Cloud Services portfolio: custom websites, Shopify storefronts, mobile apps, desktop software, AI tools, and SEO campaigns.', url: canonicalUrl })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Our Work', url: canonicalUrl }])} />
      <WorkClient />
    </>
  );
}
