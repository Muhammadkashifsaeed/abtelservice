import { Metadata } from 'next';
import ConsultationClient from './ConsultationClient';
import JsonLd from '@/components/JsonLd';
import { getServiceSchema, getBreadcrumbSchema } from '@/lib/structured-data';
import { getCanonicalUrl, getPageSocialMetadata, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/consultation');

export const metadata: Metadata = {
  ...getPageSocialMetadata({ title: 'Free Consultation | Web, App, SEO & Digital Strategy', description: 'Book a free 30-minute consultation with Abtel Cloud Services for your web, mobile app, Shopify, SEO, or AI project and get a clear roadmap.', pathname: '/consultation' }),
};

export default function Consultation() {
  return (
    <>
      <JsonLd data={getServiceSchema({ title: 'Free Consultation | Web, App, SEO & Digital Strategy', description: 'Book a free 30-minute consultation with Abtel Cloud Services for your web, mobile app, Shopify, SEO, or AI project and get a clear roadmap.', url: canonicalUrl })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Free Consultation', url: canonicalUrl }])} />
      <ConsultationClient />
    </>
  );
}
