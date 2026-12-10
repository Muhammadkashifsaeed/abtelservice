import { Metadata } from 'next';
import ConsultationClient from './ConsultationClient';
import JsonLd from '@/components/JsonLd';
import { getServiceSchema, getBreadcrumbSchema, brand } from '@/lib/structured-data';
import { getCanonicalUrl, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/consultation');

export const metadata: Metadata = {
  title: 'Free Consultation | Web, App, SEO & Digital Strategy',
  description: 'Book a free 30-minute consultation with Abtel Cloud Services for your web, mobile app, Shopify, SEO, or AI project and get a clear roadmap.',
  openGraph: {
    title: 'Free Consultation | Web, App, SEO & Digital Strategy',
    description: 'Book a free 30-minute consultation with Abtel Cloud Services for your web, mobile app, Shopify, SEO, or AI project and get a clear roadmap.',
    url: canonicalUrl,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/og/consultation.jpg', width: 1200, height: 630, alt: 'Book a consultation with Abtel Cloud Services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Consultation | Web, App, SEO & Digital Strategy',
    description: 'Book a free 30-minute consultation with Abtel Cloud Services for your web, mobile app, Shopify, SEO, or AI project and get a clear roadmap.',
    images: [{ url: '/og/consultation.jpg', width: 1200, height: 630, alt: 'Book a consultation with Abtel Cloud Services' }],
  },
  alternates: {
    canonical: canonicalUrl,
  },
};

export default function Consultation() {
  return (
    <>
      <JsonLd data={getServiceSchema({ title: 'Free Consultation | Web, App, SEO & Digital Strategy', description: 'Book a free 30-minute consultation with Abtel Cloud Services for your web, mobile app, Shopify, SEO, or AI project and get a clear roadmap.', url: canonicalUrl })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Free Consultation', url: canonicalUrl }])} />
      <ConsultationClient />
    </>
  );
}
