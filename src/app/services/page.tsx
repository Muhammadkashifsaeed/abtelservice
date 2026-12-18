import { Metadata } from 'next';
import ServicesClient from './ServicesClient';
import JsonLd from '@/components/JsonLd';
import { getWebPageSchema, getBreadcrumbSchema } from '@/lib/structured-data';
import { getCanonicalUrl, getPageSocialMetadata, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/services');

export const metadata: Metadata = {
  ...getPageSocialMetadata({
    title: 'Data Center Infrastructure Capabilities | ACS',
    description: 'Explore ACS data center deployment, network and infrastructure automation, platform engineering, observability, validation and turnover.',
    pathname: '/services',
    image: '/og/services.jpg',
    keywords: ['data center deployment', 'network infrastructure', 'network automation', 'infrastructure automation', 'platform engineering', 'observability operations', 'technical validation', 'data center turnover'],
  }),
};

export default function Services() {
  return (
    <>
      <JsonLd data={getWebPageSchema({
        title: 'Infrastructure Services for Every Stage of Delivery',
        description: 'ACS capabilities across data center deployment, network infrastructure, automation, platform operations and technical turnover.',
        url: canonicalUrl,
      })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Capabilities', url: canonicalUrl }])} />
      <ServicesClient />
    </>
  );
}
