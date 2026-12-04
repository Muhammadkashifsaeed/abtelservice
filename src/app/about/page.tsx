import { Metadata } from 'next';
import AboutClient from './AboutClient';
import JsonLd from '@/components/JsonLd';
import { getWebPageSchema, getBreadcrumbSchema, brand } from '@/lib/structured-data';
import { getCanonicalUrl, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/about');

export const metadata: Metadata = {
  title: 'About Abtel Cloud Services | San Antonio Digital Studio',
  description: 'San Antonio digital studio building premium websites, mobile apps, Shopify stores & custom software since 2018. 6-stage process, transparent pricing, measurable ROI. Meet the team.',
  openGraph: {
    title: 'About Abtel Cloud Services | San Antonio Digital Studio',
    description: 'San Antonio digital studio building premium websites, mobile apps, Shopify stores & custom software since 2018. 6-stage process, transparent pricing, measurable ROI. Meet the team.',
    url: canonicalUrl,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
  images: [
      {
        url: '/uploads/contact.webp',
        width: 1200,
        height: 630,
        alt: 'About Abtel Cloud Services - San Antonio Digital Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Abtel Cloud Services | San Antonio Digital Studio',
    description: 'San Antonio digital studio building premium websites, mobile apps, Shopify stores & custom software since 2018. 6-stage process, transparent pricing, measurable ROI. Meet the team.',
    images: ['/uploads/contact.webp'],
  },
  alternates: {
    canonical: canonicalUrl,
  },
};

export default function About() {
  return (
    <>
      <JsonLd data={getWebPageSchema({ title: 'About Abtel Cloud Services | San Antonio Digital Studio', description: 'San Antonio digital studio building premium websites, mobile apps, Shopify stores & custom software since 2018. 6-stage process, transparent pricing, measurable ROI. Meet the team.', url: canonicalUrl })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'About Us', url: canonicalUrl }])} />
      <AboutClient />
    </>
  );
}
