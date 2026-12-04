import { Metadata } from 'next';
import { PageHero, ArrowLink } from '@/components/ui';
import { brand } from '@/lib/structured-data';
import { getCanonicalUrl } from '@/lib/seo';

const canonicalUrl = getCanonicalUrl('/404');

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you\'re looking for doesn\'t exist. Return to the homepage or explore our services, portfolio, insights, or contact us for a free consultation.',
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: 'Page Not Found | Abtel Cloud Services',
    description: 'The page you\'re looking for doesn\'t exist. Return to the homepage or explore our services, portfolio, insights, or contact us for a free consultation.',
    url: canonicalUrl,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/uploads/contact.webp',
        width: 1200,
        height: 630,
        alt: 'Abtel Cloud Services - Page Not Found',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Page Not Found | Abtel Cloud Services',
    description: 'The page you\'re looking for doesn\'t exist. Return to the homepage or explore our services, portfolio, insights, or contact us for a free consultation.',
    images: ['/uploads/contact.webp'],
  },
};

export default function NotFound() {
  return (
    <PageHero title="This page doesn't exist" text="The link may be old or mistyped.">
      <ArrowLink to="/">Go to the home page</ArrowLink>
    </PageHero>
  );
}