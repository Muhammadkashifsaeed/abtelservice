import { Metadata } from 'next';
import BlogClient from './BlogClient';
import { getCanonicalUrl, getSiteUrl } from '@/lib/seo';
import { brand } from '@/lib/structured-data';

const siteUrl = getSiteUrl();
const canonicalUrl = getCanonicalUrl('/blog');

export const metadata: Metadata = {
  title: 'Blog | Abtel Cloud Services',
  description: 'Latest articles on web development, digital marketing, mobile apps, e-commerce, design, and integrations from the Abtel Cloud Services team.',
  keywords: ['blog', 'web development', 'digital marketing', 'mobile apps', 'e-commerce', 'UI/UX design', 'API integrations', 'SEO', 'Shopify', 'AI'],
  openGraph: {
    title: 'Blog | Abtel Cloud Services',
    description: 'Latest articles on web development, digital marketing, mobile apps, e-commerce, design, and integrations from the Abtel Cloud Services team.',
    url: canonicalUrl,
    siteName: brand,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/uploads/contact.webp',
        width: 1200,
        height: 630,
        alt: 'Abtel Cloud Services - Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog | Abtel Cloud Services',
    description: 'Latest articles on web development, digital marketing, mobile apps, e-commerce, design, and integrations from the Abtel Cloud Services team.',
    images: ['/uploads/contact.webp'],
  },
  alternates: {
    canonical: canonicalUrl,
  },
};

export default function Blog() {
  return <BlogClient />;
}