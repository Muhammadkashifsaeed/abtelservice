import { Metadata } from 'next';
import ServicesClient from './ServicesClient';
import JsonLd from '@/components/JsonLd';
import { getServiceSchema, getBreadcrumbSchema, brand } from '@/lib/structured-data';
import { getCanonicalUrl, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/services');

export const metadata: Metadata = {
  title: 'Digital Services | Web Dev, Mobile Apps, SEO & Shopify',
  description: 'Abtel Cloud Services: custom web development, Flutter mobile apps, Shopify e-commerce, SEO & digital marketing, UI/UX design, API integrations. Free consultation.',
  openGraph: {
    title: 'Digital Services | Web Dev, Mobile Apps, SEO & Shopify',
    description: 'Abtel Cloud Services: custom web development, Flutter mobile apps, Shopify e-commerce, SEO & digital marketing, UI/UX design, API integrations. Free consultation.',
    url: canonicalUrl,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
  images: [
      {
        url: '/uploads/contact.webp',
        width: 1200,
        height: 630,
        alt: 'Abtel Cloud Services - Digital Services Overview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Services | Web Dev, Mobile Apps, SEO & Shopify',
    description: 'Abtel Cloud Services: custom web development, Flutter mobile apps, Shopify e-commerce, SEO & digital marketing, UI/UX design, API integrations. Free consultation.',
    images: ['/uploads/contact.webp'],
  },
  alternates: {
    canonical: canonicalUrl,
  },
};

export default function Services() {
  return (
    <>
      <JsonLd data={getServiceSchema({ title: 'Digital Services | Web Dev, Mobile Apps, SEO & Shopify', description: 'Abtel Cloud Services: custom web development, Flutter mobile apps, Shopify e-commerce, SEO & digital marketing, UI/UX design, API integrations. Free consultation.', url: canonicalUrl, provider: brand })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Services', url: canonicalUrl }])} />
      <ServicesClient />
    </>
  );
}
