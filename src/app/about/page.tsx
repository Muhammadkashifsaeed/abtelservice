import { Metadata } from 'next';
import AboutClient from './AboutClient';
import JsonLd from '@/components/JsonLd';
import { getWebPageSchema, getBreadcrumbSchema } from '@/lib/structured-data';
import { getCanonicalUrl, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/about');

export const metadata: Metadata = {
  title: {
    absolute: 'About ACS | San Antonio Digital Studio',
  },
  description: 'Learn about ACS, a digital studio combining design and engineering to build web platforms, mobile apps, e-commerce experiences, and connected software.',
  openGraph: {
    title: 'About ACS | San Antonio Digital Studio',
    description: 'Learn about ACS, a digital studio combining design and engineering to build web platforms, mobile apps, e-commerce experiences, and connected software.',
    url: canonicalUrl,
    siteName: 'ACS',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/uploads/acs-app-icon-512.png', width: 512, height: 512, alt: 'ACS logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About ACS | San Antonio Digital Studio',
    description: 'Learn about ACS, a digital studio combining design and engineering to build web platforms, mobile apps, e-commerce experiences, and connected software.',
    images: [{ url: '/uploads/acs-app-icon-512.png', width: 512, height: 512, alt: 'ACS logo' }],
  },
  alternates: {
    canonical: canonicalUrl,
  },
};

export default function About() {
  return (
    <>
      <JsonLd data={getWebPageSchema({ title: 'About ACS | San Antonio Digital Studio', description: 'Learn about ACS, a digital studio combining design and engineering to build web platforms, mobile apps, e-commerce experiences, and connected software.', url: canonicalUrl })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'About Us', url: canonicalUrl }])} />
      <AboutClient />
    </>
  );
}
