'use client';

import dynamic from 'next/dynamic';
import siteData from '@/lib/site.json';

type Service = (typeof siteData.services)[number];

const ServiceDetailClient = dynamic(() => import('./ServiceDetailClient'), {
  ssr: false,
  loading: () => <div>Loading...</div>,
});

export default function ServiceDetailWrapper({ service, others }: { service: Service; others: Service[] }) {
  return <ServiceDetailClient service={service} others={others} />;
}
