import { getSiteUrl } from './seo';

export const siteUrl = getSiteUrl();
export const brand = 'Abtel Cloud Services';

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: brand,
    url: siteUrl,
    logo: `${siteUrl}/uploads/black_acs_cloud_services_logo.png`,
    sameAs: [
      'https://www.instagram.com/abtelcloud/',
      'https://www.facebook.com/abtelcloud/',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-800-484-4204',
      contactType: 'customer service',
      availableLanguage: 'English',
      areaServed: 'US',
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
    name: brand,
    url: siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function getWebPageSchema({ title, description, url, image }: { title: string; description: string; url: string; image?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url,
    image: image ? `${siteUrl}${image}` : undefined,
    isPartOf: { '@id': `${siteUrl}#website` },
  };
}

export function getServiceSchema({ title, description, url, image, provider = brand }: { title: string; description: string; url: string; image?: string; provider?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    description,
    url,
    image: image ? `${siteUrl}${image}` : undefined,
    provider: {
      '@type': 'Organization',
      name: provider,
      url: siteUrl,
    },
    areaServed: 'US',
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: `${siteUrl}/consultation`,
      servicePhone: '+1-800-484-4204',
      availableLanguage: 'English',
    },
  };
}

export function getArticleSchema({ title, description, url, image, authorName, datePublished, dateModified, publisher = brand }: { title: string; description: string; url: string; image?: string; authorName: string; datePublished: string; dateModified?: string; publisher?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url,
    image: image ? `${siteUrl}${image}` : undefined,
    author: {
      '@type': 'Person',
      name: authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: publisher,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/uploads/black_acs_cloud_services_logo.png`,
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
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: brand,
    url: siteUrl,
    telephone: '+1-800-484-4204',
    email: 'sales@abtelcloudservices.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'San Antonio',
      addressRegion: 'TX',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 29.4241,
      longitude: -98.4936,
    },
    priceRange: '$$',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    sameAs: [
      'https://www.instagram.com/abtelcloud/',
      'https://www.facebook.com/abtelcloud/',
    ],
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
