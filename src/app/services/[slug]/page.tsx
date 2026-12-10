import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceDetailClient from './ServiceDetailClient';
import JsonLd from '@/components/JsonLd';
import { getServiceSchema, getBreadcrumbSchema, brand } from '@/lib/structured-data';
import { getCanonicalUrl, getSiteUrl } from '@/lib/seo';

export async function generateStaticParams() {
  const { services } = await import('@/lib/site.json');
  return services.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }): Promise<Metadata> {
  const { slug } = await params;
  const { services } = await import('@/lib/site.json');
  const s = services.find(x => x.slug === slug);
  if (!s) return { title: 'Service Not Found' };
  
  const pageUrl = getCanonicalUrl(`/services/${slug}`);
  const ogTitle = s.meta_title || `${s.title} | ${brand}`;
  const description = s.meta_description || s.summary;
  const image = '/uploads/acs-app-icon-512.png';

  return {
    title: s.meta_title ? { absolute: s.meta_title } : s.title,
    description,
    openGraph: {
      title: ogTitle,
      description,
      url: pageUrl,
      siteName: brand,
      type: 'website',
      locale: 'en_US',
      images: [{ url: image, width: 512, height: 512, alt: 'Abtel Cloud Services logo' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      images: [{ url: image, width: 512, height: 512, alt: 'Abtel Cloud Services logo' }],
    },
    alternates: {
      canonical: pageUrl,
    },
  };
}

export default async function ServiceDetail({ params }) {
  const { slug } = await params;
  const { services } = require('@/lib/site.json');
  const s = services.find(x => x.slug === slug);
  
  if (!s) {
    notFound();
  }

  const others = services.filter(x => x.id !== s.id);
  const siteUrl = getSiteUrl();
  const pageUrl = getCanonicalUrl(`/services/${slug}`);

  return (
    <>
      <JsonLd data={getServiceSchema({ title: s.title, description: s.summary, url: pageUrl, image: s.image })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Services', url: getCanonicalUrl('/services') }, { name: s.title, url: pageUrl }])} />
      <ServiceDetailClient service={s} others={others} />
    </>
  );
}
