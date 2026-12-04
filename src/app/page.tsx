import { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import Statement from '@/components/home/Statement';
import Journey from '@/components/home/Journey';
import Build from '@/components/home/Build';
import Process from '@/components/home/Process';
import SelectedWork from '@/components/home/SelectedWork';
import Reading from '@/components/home/Reading';
import JsonLd from '@/components/JsonLd';
import { getLocalBusinessSchema, getBreadcrumbSchema, brand } from '@/lib/structured-data';
import { getCanonicalUrl, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('');

export const metadata: Metadata = {
  title: 'IT Services & Website Development Company | Abtel Cloud Services',
  description: 'Professional IT services and website development that turn visitors into clients. Websites, Shopify, apps, AI, SEO and desktop software. Free consultation.',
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
  ],
  openGraph: {
    title: 'IT Services & Website Development Company | Abtel Cloud Services',
    description: 'Professional IT services and website development that turn visitors into clients. Websites, Shopify, apps, AI, SEO and desktop software. Free consultation.',
    url: siteUrl,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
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
    description: 'Professional IT services and website development that turn visitors into clients. Websites, Shopify, apps, AI, SEO and desktop software. Free consultation.',
    images: ['/uploads/contact.webp'],
  },
  alternates: {
    canonical: canonicalUrl,
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={getLocalBusinessSchema()} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }])} />
      <Hero />
      <Statement />
      <Journey />
      <Build />
      <Process />
      <SelectedWork />
      <Reading />
    </>
  );
}
