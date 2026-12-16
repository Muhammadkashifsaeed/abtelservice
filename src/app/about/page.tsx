import { Metadata } from 'next';
import AboutClient from './AboutClient';
import JsonLd from '@/components/JsonLd';
import { getWebPageSchema, getBreadcrumbSchema } from '@/lib/structured-data';
import { getCanonicalUrl, getPageSocialMetadata, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/about');

export const metadata: Metadata = {
  ...getPageSocialMetadata({ title: 'About Abtel Cloud Services | San Antonio Web Agency', description: 'Learn about ACS, a digital studio combining design and engineering to build web platforms, mobile apps, e-commerce experiences, and connected software.', pathname: '/about' }),
};

export default function About() {
  return (
    <>
      <JsonLd data={getWebPageSchema({ title: 'About Abtel Cloud Services | San Antonio Web Agency', description: 'Learn about ACS, a digital studio combining design and engineering to build web platforms, mobile apps, e-commerce experiences, and connected software.', url: canonicalUrl })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'About Us', url: canonicalUrl }])} />
      <AboutClient />
    </>
  );
}
