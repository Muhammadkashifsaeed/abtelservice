import { Metadata } from 'next';
import AboutClient from './AboutClient';
import JsonLd from '@/components/JsonLd';
import { getWebPageSchema, getBreadcrumbSchema, siteUrl, brand } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Meet Abtel Cloud Services, the studio in San Antonio building websites, apps, marketing, e-commerce, design, and integrations for brands that want to look premium and win clients.',
  openGraph: {
    title: 'About Us | Abtel Cloud Services',
    description: 'Meet Abtel Cloud Services, the studio in San Antonio building websites, apps, marketing, e-commerce, design, and integrations for brands that want to look premium and win clients.',
    url: `${siteUrl}/about`,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/uploads/og-image.png',
        width: 1200,
        height: 630,
        alt: 'About Abtel Cloud Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us | Abtel Cloud Services',
    description: 'Meet Abtel Cloud Services, the studio in San Antonio building websites, apps, marketing, e-commerce, design, and integrations for brands that want to look premium and win clients.',
    images: ['/uploads/og-image.png'],
  },
  alternates: {
    canonical: `${siteUrl}/about`,
  },
};

export default function About() {
  return (
    <>
      <JsonLd data={getWebPageSchema({ title: 'About Us', description: 'Meet Abtel Cloud Services, the studio in San Antonio building websites, apps, marketing, e-commerce, design, and integrations for brands that want to look premium and win clients.', url: `${siteUrl}/about` })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'About Us', url: `${siteUrl}/about` }])} />
      <AboutClient />
    </>
  );
}
