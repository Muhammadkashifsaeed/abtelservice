import { Metadata } from 'next';
import ContactClient from './ContactClient';
import JsonLd from '@/components/JsonLd';
import { getLocalBusinessSchema, getBreadcrumbSchema } from '@/lib/structured-data';
import { getCanonicalUrl, getPageSocialMetadata, getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/contact');
const contactBusinessSchema = (({ telephone, ...business }) => business)(getLocalBusinessSchema());

export const metadata: Metadata = {
  ...getPageSocialMetadata({ title: 'Contact Us | Free Consultation, San Antonio, TX', description: 'Contact ACS in San Antonio, TX by email or WhatsApp to discuss your website, app, e-commerce, or software project.', pathname: '/contact' }),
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
