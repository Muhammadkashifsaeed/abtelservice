import { Metadata } from 'next';
import ConsultationClient from './ConsultationClient';
import JsonLd from '@/components/JsonLd';
import { getServiceSchema, getBreadcrumbSchema, siteUrl, brand } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: 'Free Consultation',
  description: 'Book a free, no-obligation consultation. Tell us your goal and get a clear next-step plan.',
  openGraph: {
    title: 'Free Consultation | Abtel Cloud Services',
    description: 'Book a free, no-obligation consultation. Tell us your goal and get a clear next-step plan.',
    url: `${siteUrl}/consultation`,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/uploads/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Free Consultation - Abtel Cloud Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Consultation | Abtel Cloud Services',
    description: 'Book a free, no-obligation consultation. Tell us your goal and get a clear next-step plan.',
    images: ['/uploads/og-image.png'],
  },
  alternates: {
    canonical: `${siteUrl}/consultation`,
  },
};

export default function Consultation() {
  return (
    <>
      <JsonLd data={getServiceSchema({ title: 'Free Consultation', description: 'Book a free, no-obligation consultation. Tell us your goal and get a clear next-step plan.', url: `${siteUrl}/consultation`, provider: brand })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Free Consultation', url: `${siteUrl}/consultation` }])} />
      <ConsultationClient />
    </>
  );
}
