import { Metadata } from 'next';
import ServicesClient from './ServicesClient';
import JsonLd from '@/components/JsonLd';
import { getServiceSchema, getBreadcrumbSchema, siteUrl, brand } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Web development, mobile apps, digital marketing, e-commerce, UI/UX design, and API integrations from Abtel Cloud Services. Free consultation.',
  openGraph: {
    title: 'Services | Abtel Cloud Services',
    description: 'Web development, mobile apps, digital marketing, e-commerce, UI/UX design, and API integrations from Abtel Cloud Services. Free consultation.',
    url: `${siteUrl}/services`,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/uploads/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Abtel Cloud Services - Our Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services | Abtel Cloud Services',
    description: 'Web development, mobile apps, digital marketing, e-commerce, UI/UX design, and API integrations from Abtel Cloud Services. Free consultation.',
    images: ['/uploads/og-image.png'],
  },
  alternates: {
    canonical: `${siteUrl}/services`,
  },
};

export default function Services() {
  return (
    <>
      <JsonLd data={getServiceSchema({ title: 'Services', description: 'Web development, mobile apps, digital marketing, e-commerce, UI/UX design, and API integrations from Abtel Cloud Services.', url: `${siteUrl}/services`, provider: brand })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Services', url: `${siteUrl}/services` }])} />
      <ServicesClient />
    </>
  );
}
