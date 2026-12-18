'use client';

import { useSearchParams } from 'next/navigation';

const serviceTitles: Record<string, string> = {
  'data-center-deployment': 'Data Center Deployment & Turn-Up',
  'network-automation': 'Network Infrastructure & Automation',
  'infrastructure-automation': 'Infrastructure Automation & IaC',
  'platform-engineering': 'Cloud & Platform Engineering',
  'observability-operations': 'Observability & Operations',
  'validation-turnover': 'Validation, QA & Turnover',
};

export default function ServiceInquiryContext() {
  const searchParams = useSearchParams();
  const service = serviceTitles[searchParams.get('service') ?? ''];

  if (!service) return null;

  return (
    <aside className="consultation-service-context" aria-label="Selected capability">
      <span>Selected capability</span>
      <strong>{service}</strong>
      <p>Include this capability in your project details below. The external inquiry form does not prefill its fields.</p>
    </aside>
  );
}
