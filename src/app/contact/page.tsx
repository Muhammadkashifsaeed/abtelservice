import { Metadata } from 'next';
import ContactClient from './ContactClient';
import JsonLd from '@/components/JsonLd';
import { getLocalBusinessSchema, getBreadcrumbSchema, brand } from '@/lib/structured-data';
import { getCanonicalUrl, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/contact');

export const metadata: Metadata = {
  title: 'Contact Us | Free Consultation, San Antonio, TX',
  description: 'Contact Abtel Cloud Services in San Antonio, TX. Email sales@abtelcloudservices.com, call +1 800 484 4204, or message us on WhatsApp.',
  openGraph: {
    title: 'Contact Us | Free Consultation, San Antonio, TX',
    description: 'Contact Abtel Cloud Services in San Antonio, TX. Email sales@abtelcloudservices.com, call +1 800 484 4204, or message us on WhatsApp.',
    url: canonicalUrl,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/uploads/acs-app-icon-512.png', width: 512, height: 512, alt: 'Abtel Cloud Services logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us | Free Consultation, San Antonio, TX',
    description: 'Contact Abtel Cloud Services in San Antonio, TX. Email sales@abtelcloudservices.com, call +1 800 484 4204, or message us on WhatsApp.',
    images: [{ url: '/uploads/acs-app-icon-512.png', width: 512, height: 512, alt: 'Abtel Cloud Services logo' }],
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
