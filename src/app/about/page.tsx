import { Metadata } from 'next';
import AboutClient from './AboutClient';
import JsonLd from '@/components/JsonLd';
import { getWebPageSchema, getBreadcrumbSchema } from '@/lib/structured-data';
import { getCanonicalUrl, getPageSocialMetadata, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/about');
const title = 'About ACS | Data Center Infrastructure & DevOps';
const description = 'Explore ACS and its focus on data center infrastructure and DevOps, delivery approach, and project engagement principles.';

export const metadata: Metadata = {
  ...getPageSocialMetadata({ title, description, pathname: '/about', image: '/og/about.jpg', keywords: ['about ACS', 'data center infrastructure', 'DevOps delivery', 'infrastructure project approach'] }),
};

export default function About() {
  return (
    <>
      <JsonLd data={getWebPageSchema({ title, description, url: canonicalUrl })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'About Us', url: canonicalUrl }])} />
      <AboutClient />
    </>
  );
}
