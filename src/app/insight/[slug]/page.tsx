import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import InsightArticleClient from './InsightArticleClient';
import articlesData from '@/lib/articles.json';
import JsonLd from '@/components/JsonLd';
import { getArticleSchema, getBreadcrumbSchema, brand } from '@/lib/structured-data';
import { getCanonicalUrl, getSiteUrl } from '@/lib/seo';

export async function generateStaticParams() {
  const { posts } = await import('@/lib/site.json');
  return posts.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }): Promise<Metadata> {
  const { posts } = await import('@/lib/site.json');
  const post = posts.find(p => p.slug === params.slug);
  if (!post) return { title: 'Article Not Found' };
  
  const siteUrl = getSiteUrl();
  const pageUrl = getCanonicalUrl(`/insight/${params.slug}`);
  const title = post.meta_title || `${post.title} | ${brand}`;
  const description = post.meta_description || post.excerpt;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: brand,
      type: 'article',
      locale: 'en_US',
      publishedTime: post.published_at,
      authors: [post.author_name || 'Abtel Team'],
      images: [
        {
          url: post.cover_image || '/uploads/contact.webp',
          width: 1200,
          height: 630,
          alt: `${post.title} - ${brand}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [post.cover_image || '/uploads/contact.webp'],
    },
    alternates: {
      canonical: pageUrl,
    },
  };
}

export default function InsightArticle({ params }) {
  const { posts } = require('@/lib/site.json');
  const post = posts.find(p => p.slug === params.slug);
  
  if (!post) {
    notFound();
  }

  const more = posts.filter(p => p.id !== post.id).slice(0, 3);
  const body = articlesData[post.slug] || '';
  const siteUrl = getSiteUrl();
  const pageUrl = getCanonicalUrl(`/insight/${params.slug}`);

  return (
    <>
      <JsonLd data={getArticleSchema({ title: post.title, description: post.excerpt, url: pageUrl, image: post.cover_image, authorName: post.author_name || 'Abtel Team', datePublished: post.published_at })} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Insight', url: getCanonicalUrl('/insight') }, { name: post.title, url: pageUrl }])} />
      <InsightArticleClient post={post} more={more} body={body} />
    </>
  );
}