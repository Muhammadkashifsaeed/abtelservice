import { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import Statement from '@/components/home/Statement';
import WhoWeSupport from '@/components/home/WhoWeSupport';
import HomeCapabilities from '@/components/home/HomeCapabilities';
import Journey from '@/components/home/Journey';
import WhyACS from '@/components/home/WhyACS';
import Process from '@/components/home/Process';
import ProjectExperiencePreview from '@/components/home/ProjectExperiencePreview';
import HomeProjectCTA from '@/components/home/HomeProjectCTA';
import Customers from '@/components/home/Customers';
import JsonLd from '@/components/JsonLd';
import { getLocalBusinessSchema, getBreadcrumbSchema } from '@/lib/structured-data';
import { getPageSocialMetadata, getSiteUrl } from '@/lib/seo';
import HomeIntroPreloader from '@/components/home/HomeIntroPreloader';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  ...getPageSocialMetadata({
    title: 'Data Center Infrastructure & DevOps | ACS',
    description: 'ACS supports data center deployment, network and infrastructure automation, technical validation and operational handoff for project teams.',
    pathname: '/',
  }),
  keywords: [
    'data center infrastructure',
    'data center deployment',
    'infrastructure automation',
    'network automation',
    'DevOps',
    'technical validation',
    'operational handoff',
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={getLocalBusinessSchema()} />
      <JsonLd data={getBreadcrumbSchema([{ name: 'Home', url: siteUrl }])} />
      <HomeIntroPreloader />
      <Hero />
      <Statement />
      <WhoWeSupport />
      <HomeCapabilities />
      <Journey />
      <WhyACS />
      <Process />
      <ProjectExperiencePreview />
      <HomeProjectCTA />
      <Customers />
    </>
  );
}
