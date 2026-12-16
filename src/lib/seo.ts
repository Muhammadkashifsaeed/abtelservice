import type { Metadata } from 'next';

export const PRODUCTION_SITE_URL = 'https://abtelcloudservices.com';
export const DEVELOPMENT_SITE_URL = 'http://localhost:3000';
export const SITE_NAME = 'Abtel Cloud Services';

export function getSiteUrl(): string {
  if (process.env.NODE_ENV === 'development') {
    return DEVELOPMENT_SITE_URL;
  }
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, '');
  }
  return PRODUCTION_SITE_URL;
}

export function getCanonicalUrl(path: string = ''): string {
  const base = getSiteUrl().replace(/\/+$/, '');
  const normalizedPath = path ? `/${path.replace(/^\/+/, '')}` : '';
  return `${base}${normalizedPath}`;
}

export const brand = 'ACS';

type PageSocialMetadataInput = {
  title: string;
  description: string;
  pathname: string;
  type?: 'website' | 'article';
  authors?: string[];
  publishedTime?: string;
};

export function getPageSocialMetadata({
  title,
  description,
  pathname,
  type = 'website',
  authors,
  publishedTime,
}: PageSocialMetadataInput): Metadata {
  const canonicalUrl = getCanonicalUrl(pathname);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type,
      locale: 'en_US',
      ...(authors ? { authors } : {}),
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}
