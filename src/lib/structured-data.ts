import { getSiteUrl } from './seo';
import siteData from './site.json';

export const siteUrl = getSiteUrl();
export const brand = 'ACS';
const fullBrand = 'Abtel Cloud Services';
const siteContent = siteData.content;
const socialProfiles = [siteContent['settings.facebook'], siteContent['settings.instagram']]
  .filter(Boolean)
  .map((profile) => {
    const url = new URL(profile);
    if (url.hostname.endsWith('instagram.com')) url.search = '';
    if (url.hostname.endsWith('facebook.com')) url.searchParams.delete('mibextid');
    return url.toString();
  });

function absoluteUrl(path: string): string {
  return new URL(path, `${siteUrl}/`).toString();
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: fullBrand,
    url: siteUrl,
    logo: absoluteUrl('/uploads/black_acs_cloud_services_logo.png'),
    sameAs: socialProfiles,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteContent['settings.phone'],
      email: siteContent['settings.email'],
      contactType: 'business inquiries',
      availableLanguage: 'English',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'San Antonio',
      addressRegion: 'TX',
      addressCountry: 'US',
    },
  };
}

export function getWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: fullBrand,
    url: siteUrl,
    publisher: { '@id': `${siteUrl}/#organization` },
  };
}

export function getWebPageSchema({ title, description, url, image }: { title: string; description: string; url: string; image?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url,
    image: image ? absoluteUrl(image) : undefined,
    isPartOf: { '@id': `${siteUrl}/#website` },
  };
}

export function getServiceSchema({ title, description, url, image, provider = fullBrand }: { title: string; description: string; url: string; image?: string; provider?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    description,
    url,
    image: image ? absoluteUrl(image) : undefined,
    provider: {
      '@type': 'Organization',
      name: provider,
      url: siteUrl,
      '@id': `${siteUrl}/#organization`,
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: `${siteUrl}/consultation`,
      servicePhone: siteContent['settings.phone'],
      availableLanguage: 'English',
    },
  };
}

export function getArticleSchema({ title, description, url, image, authorName, datePublished, dateModified, publisher = fullBrand }: { title: string; description: string; url: string; image?: string; authorName: string; datePublished: string; dateModified?: string; publisher?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    url,
    image: image ? absoluteUrl(image) : undefined,
    author: {
      '@type': 'Person',
      name: authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: publisher,
      '@id': `${siteUrl}/#organization`,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/uploads/black_acs_cloud_services_logo.png'),
      },
    },
    datePublished,
    dateModified: dateModified || datePublished,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  const navigationLabels: Record<string, string> = {
    Services: 'Capabilities',
    'Our Work': 'Project Experience',
    Blog: 'Insights',
  };

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: navigationLabels[item.name] ?? item.name,
      item: item.url,
    })),
  };
}

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/#localbusiness`,
    name: fullBrand,
    url: siteUrl,
    parentOrganization: { '@id': `${siteUrl}/#organization` },
    telephone: siteContent['settings.phone'],
    email: siteContent['settings.email'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'San Antonio',
      addressRegion: 'TX',
      addressCountry: 'US',
    },
    sameAs: socialProfiles,
  };
}

export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
