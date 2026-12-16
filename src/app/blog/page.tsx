import { Metadata } from 'next';
import BlogClient from './BlogClient';
import { getPageSocialMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...getPageSocialMetadata({ title: 'Web Development & Digital Marketing Blog | ACS', description: 'Practical insights on web development, digital marketing, mobile apps, Shopify e-commerce, UI/UX design, and API integrations from Abtel Cloud Services.', pathname: '/blog' }),
  keywords: ['blog', 'web development', 'digital marketing', 'mobile apps', 'e-commerce', 'UI/UX design', 'API integrations', 'SEO', 'Shopify', 'AI'],
};

export default function Blog() {
  return <BlogClient />;
}
