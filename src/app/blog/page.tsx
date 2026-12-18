import { Metadata } from 'next';
import BlogClient from './BlogClient';
import { getPageSocialMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...getPageSocialMetadata({ title: 'Insights for Infrastructure Delivery Teams | ACS', description: 'Practical guidance on data center deployment readiness, network standards, infrastructure automation, observability and technical turnover.', pathname: '/blog', image: '/og/blog.jpg' }),
  keywords: ['data center deployment', 'infrastructure automation', 'network deployment', 'fiber documentation', 'operational readiness', 'observability', 'technical turnover'],
};

export default function Blog() {
  return <BlogClient />;
}
