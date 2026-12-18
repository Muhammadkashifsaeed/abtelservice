import { Metadata } from 'next';
import ContactClient from './ContactClient';
import JsonLd from '@/components/JsonLd';
import { getLocalBusinessSchema, getBreadcrumbSchema } from '@/lib/structured-data';
import { getCanonicalUrl, getPageSocialMetadata, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/contact');
const contactBusinessSchema = getLocalBusinessSchema();

export const metadata: Metadata = {
  ...getPageSocialMetadata({ title: 'Contact ACS | Infrastructure Project Inquiries', description: 'Contact ACS about data center deployment, automation, validation, project schedules or operational handoff requirements.', pathname: '/contact', image: '/og/contact.jpg', keywords: ['contact ACS', 'data center project inquiry', 'infrastructure deployment', 'automation support'] }),
};

export default function Contact() {
  return (
    <>
      <JsonLd data={contactBusinessSchema} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Contact', url: canonicalUrl }])} />
      <ContactClient />
    </>
  );
}
