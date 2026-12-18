import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceDetailClient from './ServiceDetailClient';
import InfrastructureServicePage from './InfrastructureServicePage';
import { infrastructureServices } from './infrastructure-services';
import JsonLd from '@/components/JsonLd';
import { getServiceSchema, getBreadcrumbSchema } from '@/lib/structured-data';
import { getCanonicalUrl, getPageSocialMetadata, getSiteUrl } from '@/lib/seo';
import siteData from '@/lib/site.json';

const { services } = siteData;

export async function generateStaticParams() {
  return [
    ...services.map((service) => ({ slug: service.slug })),
    ...infrastructureServices.map((service) => ({ slug: service.slug })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const infrastructureService = infrastructureServices.find((service) => service.slug === slug);
  if (infrastructureService) {
    return getPageSocialMetadata({
      title: infrastructureService.metaTitle,
      description: infrastructureService.metaDescription,
      pathname: `/services/${slug}`,
      image: '/og/services.jpg',
      keywords: [infrastructureService.title, 'data center infrastructure', 'infrastructure project delivery', 'ACS'],
    });
  }

  const s = services.find(x => x.slug === slug);
  if (!s) return { title: 'Service Not Found' };
  
  const ogTitle = s.meta_title || `${s.title} | ACS`;
  const description = s.meta_description || s.summary || '';

  return {
    ...getPageSocialMetadata({
      title: ogTitle,
      description,
      pathname: `/services/${slug}`,
      image: s.image || '/og/services.jpg',
      keywords: [s.title, 'ACS services', 'technology services'],
    }),
    // Legacy agency service pages remain available for historical URLs but are not part of the new ACS offering.
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  };
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const infrastructureService = infrastructureServices.find((service) => service.slug === slug);
  if (infrastructureService) {
    const siteUrl = getSiteUrl();
    const pageUrl = getCanonicalUrl(`/services/${slug}`);
    return (
      <>
        <JsonLd data={getServiceSchema({ title: infrastructureService.title, description: infrastructureService.metaDescription, url: pageUrl })} />
        <JsonLd data={getBreadcrumbSchema([
          { name: 'Home', url: siteUrl },
          { name: 'Capabilities', url: getCanonicalUrl('/services') },
          { name: infrastructureService.title, url: pageUrl },
        ])} />
        <InfrastructureServicePage service={infrastructureService} />
      </>
    );
  }

  const s = services.find(x => x.slug === slug);
  
  if (!s) {
    notFound();
  }

  const others = services.filter(x => x.id !== s.id);
  const siteUrl = getSiteUrl();
  const pageUrl = getCanonicalUrl(`/services/${slug}`);

  return (
    <>
      <JsonLd data={getServiceSchema({ title: s.title, description: s.meta_description || s.summary || '', url: pageUrl, image: s.image })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Services', url: getCanonicalUrl('/services') }, { name: s.title, url: pageUrl }])} />
      <ServiceDetailClient service={s} others={others} />
    </>
  );
}
