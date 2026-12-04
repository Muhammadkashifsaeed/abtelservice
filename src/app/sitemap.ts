import { MetadataRoute } from 'next';
import { PRODUCTION_SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteData = require('@/lib/site.json');
  const services = siteData.services || [];
  const insights = siteData.posts || [];

  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/work',
    '/insight',
    '/news',
    '/contact',
    '/consultation',
  ].map((route) => ({
    url: `${PRODUCTION_SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${PRODUCTION_SITE_URL}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const insightRoutes = insights.map((insight) => ({
    url: `${PRODUCTION_SITE_URL}/insight/${insight.slug}`,
    lastModified: new Date(insight.published_at),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...insightRoutes];
}
