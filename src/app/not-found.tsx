import { Metadata } from 'next';
import { PageHero, ArrowLink } from '@/components/ui';
import { getPageSocialMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...getPageSocialMetadata({ title: 'Page Not Found | ACS', description: 'The page you are looking for does not exist. Return to the homepage or explore our services, portfolio, blog, or contact us.', pathname: '/404.html' }),
  robots: {
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function NotFound() {
  return (
    <PageHero title="This page doesn't exist" text="The link may be old or mistyped.">
      <ArrowLink to="/">Go to the home page</ArrowLink>
    </PageHero>
  );
}
