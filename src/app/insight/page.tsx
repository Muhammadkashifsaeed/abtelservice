import { Metadata } from 'next';
import InsightClient from './InsightClient';
import JsonLd from '@/components/JsonLd';
import { getWebPageSchema, getBreadcrumbSchema, siteUrl, brand } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: 'Insight',
  description: 'Practical articles on websites, SEO, AI, apps and lead generation from the Abtel Cloud Services team.',
  openGraph: {
    title: 'Insight | Abtel Cloud Services',
    description: 'Practical articles on websites, SEO, AI, apps and lead generation from the Abtel Cloud Services team.',
    url: `${siteUrl}/insight`,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/uploads/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Abtel Cloud Services - Insights & Articles',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Insight | Abtel Cloud Services',
    description: 'Practical articles on websites, SEO, AI, apps and lead generation from the Abtel Cloud Services team.',
    images: ['/uploads/og-image.png'],
  },
  alternates: {
    canonical: `${siteUrl}/insight`,
  },
};

export default function Insight() {
  return (
    <>
      <JsonLd data={getWebPageSchema({ title: 'Insight', description: 'Practical articles on websites, SEO, AI, apps and lead generation from the Abtel Cloud Services team.', url: `${siteUrl}/insight` })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Insight', url: `${siteUrl}/insight` }])} />
      <InsightClient />
    </>
  );
}
