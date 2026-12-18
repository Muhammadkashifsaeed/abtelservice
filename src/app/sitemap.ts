import { MetadataRoute } from 'next';
import { getSiteUrl, isProductionDeployment } from '@/lib/seo';
import { infrastructureServices } from './services/[slug]/infrastructure-services';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isProductionDeployment()) return [];
  const siteUrl = getSiteUrl();

  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/work',
    '/blog',
    '/contact',
    '/consultation',
    '/privacy-policy',
    '/terms-and-conditions',
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const serviceRoutes = infrastructureServices.map((service) => ({
      url: `${siteUrl}/services/${service.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }));

  return [...staticRoutes, ...serviceRoutes];
}
