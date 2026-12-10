export const PRODUCTION_SITE_URL = 'https://abtelservice.vercel.app';
export const DEVELOPMENT_SITE_URL = 'http://localhost:3000';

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
