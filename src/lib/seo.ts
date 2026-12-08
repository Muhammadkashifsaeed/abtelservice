export const PRODUCTION_SITE_URL = 'https://abtel-frontend.vercel.app';
export const DEVELOPMENT_SITE_URL = 'http://localhost:3000';

export function getSiteUrl(): string {
  if (process.env.NODE_ENV === 'development') {
    return DEVELOPMENT_SITE_URL;
  }
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  return PRODUCTION_SITE_URL;
}

export function getCanonicalUrl(path: string = ''): string {
  const base = getSiteUrl();
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export const brand = 'Abtel Cloud Services';