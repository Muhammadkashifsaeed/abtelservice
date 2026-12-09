import { Metadata } from 'next';
import ServicesClient from './ServicesClient';
import JsonLd from '@/components/JsonLd';
import { getServiceSchema, getBreadcrumbSchema, brand } from '@/lib/structured-data';
import { getCanonicalUrl, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/services');

export const metadata: Metadata = {
  title: 'Digital Services | Web Dev, Mobile Apps, SEO & Shopify',
  description: 'Explore Abtel Cloud Services: custom web development, mobile apps, Shopify e-commerce, digital marketing, UI/UX design, and API integrations.',
  openGraph: {
    title: 'Digital Services | Web Dev, Mobile Apps, SEO & Shopify',
    description: 'Explore Abtel Cloud Services: custom web development, mobile apps, Shopify e-commerce, digital marketing, UI/UX design, and API integrations.',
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
    description: 'Explore Abtel Cloud Services: custom web development, mobile apps, Shopify e-commerce, digital marketing, UI/UX design, and API integrations.',
    images: ['/uploads/contact.webp'],
  },
  alternates: {
    canonical: canonicalUrl,
  },
};

export default function Services() {
  return (
    <>
      <JsonLd data={getServiceSchema({ title: 'Digital Services | Web Dev, Mobile Apps, SEO & Shopify', description: 'Explore Abtel Cloud Services: custom web development, mobile apps, Shopify e-commerce, digital marketing, UI/UX design, and API integrations.', url: canonicalUrl, provider: brand })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Services', url: canonicalUrl }])} />
      <ServicesClient />
    </>
  );
}
