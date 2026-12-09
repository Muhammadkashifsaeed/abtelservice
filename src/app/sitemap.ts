import { MetadataRoute } from 'next';
import { PRODUCTION_SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

const blogSlugs = [
  { slug: 'the-roi-of-a-professional-website', lastModified: '2025-04-04' },
  { slug: 'why-diy-website-builders-cost-you-more-in-the-long-run', lastModified: '2025-02-07' },
  { slug: '5-things-every-small-business-website-needs-in-2025', lastModified: '2025-01-03' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteData = require('@/lib/site.json');
  const services = (siteData.services || []).filter((s) => s.is_active !== false);

  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/work',
    '/blog',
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

  const blogRoutes = blogSlugs.map((post) => ({
    url: `${PRODUCTION_SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.lastModified),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
