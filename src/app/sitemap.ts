import { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

const blogSlugs = [
  { slug: 'the-roi-of-a-professional-website', lastModified: '2025-04-04' },
  { slug: 'why-diy-website-builders-cost-you-more-in-the-long-run', lastModified: '2025-02-07' },
  { slug: '5-things-every-small-business-website-needs-in-2025', lastModified: '2025-01-03' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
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
    '/privacy-policy',
    '/terms-and-conditions',
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const blogRoutes = blogSlugs.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.lastModified),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
