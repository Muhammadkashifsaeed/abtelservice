import { Metadata } from 'next';
import { PageHero, ArrowLink } from '@/components/ui';
import { brand } from '@/lib/structured-data';
import { getCanonicalUrl } from '@/lib/seo';

const canonicalUrl = getCanonicalUrl('/404');

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist. Return to the homepage or explore our services, portfolio, blog, or contact us.',
  robots: {
    googleBot: {
      index: false,
      follow: false,
    },
  },
  openGraph: {
    title: 'Page Not Found | ACS',
    description: 'The page you are looking for does not exist. Return to the homepage or explore our services, portfolio, blog, or contact us.',
    url: canonicalUrl,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/uploads/acs-app-icon-512.png', width: 512, height: 512, alt: 'Abtel Cloud Services logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Page Not Found | ACS',
    description: 'The page you are looking for does not exist. Return to the homepage or explore our services, portfolio, blog, or contact us.',
    images: [{ url: '/uploads/acs-app-icon-512.png', width: 512, height: 512, alt: 'Abtel Cloud Services logo' }],
  },
};

export default function NotFound() {
  return (
    <PageHero title="This page doesn't exist" text="The link may be old or mistyped.">
      <ArrowLink to="/">Go to the home page</ArrowLink>
    </PageHero>
  );
}
