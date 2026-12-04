import { Metadata } from 'next';
import { PageHero, ArrowLink } from '@/components/ui';

export const metadata: Metadata = {
  title: "This page doesn't exist | Abtel Cloud Services",
  description: '',
};

export default function NotFound() {
  return (
    <PageHero title="This page doesn't exist" text="The link may be old or mistyped.">
      <ArrowLink to="/">Go to the home page</ArrowLink>
    </PageHero>
  );
}
