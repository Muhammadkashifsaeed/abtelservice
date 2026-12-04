import { Metadata } from 'next';
import WorkClient from './WorkClient';
import JsonLd from '@/components/JsonLd';
import { getWebPageSchema, getBreadcrumbSchema, siteUrl, brand } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: 'Our Work',
  description: 'Selected projects across web development, Shopify, apps, desktop software, AI and SEO by Abtel Cloud Services.',
  openGraph: {
    title: 'Our Work | Abtel Cloud Services',
    description: 'Selected projects across web development, Shopify, apps, desktop software, AI and SEO by Abtel Cloud Services.',
    url: `${siteUrl}/work`,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/uploads/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Abtel Cloud Services - Our Work',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Work | Abtel Cloud Services',
    description: 'Selected projects across web development, Shopify, apps, desktop software, AI and SEO by Abtel Cloud Services.',
    images: ['/uploads/og-image.png'],
  },
  alternates: {
    canonical: `${siteUrl}/work`,
  },
};

export default function Work() {
  return (
    <>
      <JsonLd data={getWebPageSchema({ title: 'Our Work', description: 'Selected projects across web development, Shopify, apps, desktop software, AI and SEO by Abtel Cloud Services.', url: `${siteUrl}/work` })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Our Work', url: `${siteUrl}/work` }])} />
      <WorkClient />
    </>
  );
}
