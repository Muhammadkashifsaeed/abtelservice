'use client';

import dynamic from 'next/dynamic';

const ServiceDetailClient = dynamic(() => import('./ServiceDetailClient'), {
  ssr: false,
  loading: () => <div>Loading...</div>,
});

export default function ServiceDetailWrapper({ service, others }) {
  return <ServiceDetailClient service={service} others={others} />;
}