import type { Metadata } from 'next';

export const PRODUCTION_SITE_URL = 'https://abtelservice.vercel.app';
export const DEVELOPMENT_SITE_URL = 'http://localhost:3000';
export const SITE_NAME = 'Abtel Cloud Services';

/** Keep local audits representative; explicitly marked Vercel previews remain noindex. */
export function isProductionDeployment(): boolean {
  return process.env.VERCEL_ENV !== 'preview';
}

export function getSiteUrl(): string {
  if (process.env.NODE_ENV === 'development') {
    return DEVELOPMENT_SITE_URL;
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
  image?: string;
  keywords?: string[];
  authors?: string[];
  publishedTime?: string;
};

export function getPageSocialMetadata({
  title,
  description,
  pathname,
  type = 'website',
  image = '/og/home.jpg',
  keywords,
  authors,
  publishedTime,
}: PageSocialMetadataInput): Metadata {
  const canonicalUrl = getCanonicalUrl(pathname);

  return {
    title: { absolute: title },
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type,
      locale: 'en_US',
      images: [image],
      ...(authors ? { authors } : {}),
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
