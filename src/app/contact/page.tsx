import { Metadata } from 'next';
import ContactClient from './ContactClient';
import JsonLd from '@/components/JsonLd';
import { getLocalBusinessSchema, getBreadcrumbSchema, brand } from '@/lib/structured-data';
import { getCanonicalUrl, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/contact');

export const metadata: Metadata = {
  title: 'Contact Us | Free Consultation, San Antonio, TX',
  description: 'Start your project with Abtel Cloud Services. Email sales@abtelcloudservices.com, call +1 800 484 4204, or WhatsApp. Web dev, mobile apps, Shopify, SEO, custom software. San Antonio, TX.',
  openGraph: {
    title: 'Contact Us | Free Consultation, San Antonio, TX',
    description: 'Start your project with Abtel Cloud Services. Email sales@abtelcloudservices.com, call +1 800 484 4204, or WhatsApp. Web dev, mobile apps, Shopify, SEO, custom software. San Antonio, TX.',
    url: canonicalUrl,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
  images: [
      {
        url: '/uploads/contact.webp',
        width: 1200,
        height: 630,
        alt: 'Contact Abtel Cloud Services - Free Consultation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us | Free Consultation, San Antonio, TX',
    description: 'Start your project with Abtel Cloud Services. Email sales@abtelcloudservices.com, call +1 800 484 4204, or WhatsApp. Web dev, mobile apps, Shopify, SEO, custom software. San Antonio, TX.',
    images: ['/uploads/contact.webp'],
  },
  alternates: {
    canonical: canonicalUrl,
  },
};

export default function Contact() {
  return (
    <>
      <JsonLd data={getLocalBusinessSchema()} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Contact', url: canonicalUrl }])} />
      <ContactClient />
    </>
  );
}
