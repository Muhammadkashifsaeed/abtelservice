import { Metadata } from 'next';
import ContactClient from './ContactClient';
import JsonLd from '@/components/JsonLd';
import { getLocalBusinessSchema, getBreadcrumbSchema, siteUrl, brand } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Email, call or WhatsApp Abtel Cloud Services in San Antonio, Texas to start your website, app, marketing, e-commerce, design, or integration project.',
  openGraph: {
    title: 'Contact | Abtel Cloud Services',
    description: 'Email, call or WhatsApp Abtel Cloud Services in San Antonio, Texas to start your website, app, marketing, e-commerce, design, or integration project.',
    url: `${siteUrl}/contact`,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/uploads/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Contact Abtel Cloud Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact | Abtel Cloud Services',
    description: 'Email, call or WhatsApp Abtel Cloud Services in San Antonio, Texas to start your website, app, marketing, e-commerce, design, or integration project.',
    images: ['/uploads/og-image.png'],
  },
  alternates: {
    canonical: `${siteUrl}/contact`,
  },
};

export default function Contact() {
  return (
    <>
      <JsonLd data={getLocalBusinessSchema()} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Contact', url: `${siteUrl}/contact` }])} />
      <ContactClient />
    </>
  );
}
