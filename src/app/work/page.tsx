import { Metadata } from 'next';
import WorkClient from './WorkClient';
import JsonLd from '@/components/JsonLd';
import { getWebPageSchema, getBreadcrumbSchema } from '@/lib/structured-data';
import { getCanonicalUrl, getPageSocialMetadata, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/work');
const title = 'Project Experience | Data Center Infrastructure & DevOps | ACS';
const description = 'Learn how ACS defines project scope, responsibilities and evidence when presenting data center infrastructure experience.';

export const metadata: Metadata = {
  ...getPageSocialMetadata({ title, description, pathname: '/work', image: '/og/work.jpg', keywords: ['data center project experience', 'infrastructure delivery', 'project scope', 'deployment evidence'] }),
};

export default function Work() {
  return (
    <>
      <JsonLd data={getWebPageSchema({ title, description, url: canonicalUrl })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Our Work', url: canonicalUrl }])} />
      <WorkClient />
    </>
  );
}
