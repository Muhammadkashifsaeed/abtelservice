import { Metadata } from 'next';
import ConsultationClient from './ConsultationClient';
import JsonLd from '@/components/JsonLd';
import { getWebPageSchema, getBreadcrumbSchema } from '@/lib/structured-data';
import { getCanonicalUrl, getPageSocialMetadata, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/consultation');

export const metadata: Metadata = {
  ...getPageSocialMetadata({ title: 'Discuss Your Infrastructure Project | ACS', description: 'Share your data center project phase, service needs, project region and target timing to start a scoped discussion with ACS.', pathname: '/consultation', image: '/og/consultation.jpg', keywords: ['data center project consultation', 'infrastructure project planning', 'DevOps project scope', 'ACS project inquiry'] }),
};

export default function Consultation() {
  return (
    <>
      <JsonLd data={getWebPageSchema({ title: 'Discuss Your Infrastructure Project | ACS', description: 'Tell ACS about your infrastructure project type, required services, project phase, location, target timing and expected engagement.', url: canonicalUrl })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Discuss a Project', url: canonicalUrl }])} />
      <ConsultationClient />
    </>
  );
}
