import { Metadata } from 'next';
import WorkClient from './WorkClient';
import JsonLd from '@/components/JsonLd';
import { getWebPageSchema, getBreadcrumbSchema } from '@/lib/structured-data';
import { getCanonicalUrl, getPageSocialMetadata, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/work');

export const metadata: Metadata = {
  ...getPageSocialMetadata({ title: 'Our Work | Web, Mobile, Shopify & AI Case Studies', description: 'Explore Abtel Cloud Services portfolio: custom websites, Shopify storefronts, mobile apps, desktop software, AI tools, and SEO campaigns.', pathname: '/work' }),
};

export default function Work() {
  return (
    <>
      <JsonLd data={getWebPageSchema({ title: 'Our Work | Web, Mobile, Shopify & AI Case Studies', description: 'Explore Abtel Cloud Services portfolio: custom websites, Shopify storefronts, mobile apps, desktop software, AI tools, and SEO campaigns.', url: canonicalUrl })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Our Work', url: canonicalUrl }])} />
      <WorkClient />
    </>
  );
}
