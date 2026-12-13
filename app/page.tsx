import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Hero from './_sections/Hero';
import OpportunityLayers from './_sections/OpportunityLayers';
import WhereWeParticipate from './_sections/WhereWeParticipate';
import ConnectedPerspective from './_sections/ConnectedPerspective';
import DesignToDelivery from './_sections/DesignToDelivery';
import ExpertiseAndIntegration from './_sections/ExpertiseAndIntegration';
import PerspectiveBeforePrescription from './_sections/PerspectiveBeforePrescription';
import CtaBlock from '@/components/CtaBlock';

export const metadata: Metadata = pageMeta({
  title: 'Aeverion · Strategic Growth Partners',
  description: 'Building value across the real estate journey. Land and Residential Development, connected by one perspective.',
  path: '/',
});

export default function Page() {
  return (
    <>
      <Hero />
      <OpportunityLayers />
      <WhereWeParticipate />
      <ConnectedPerspective />
      <DesignToDelivery />
      <ExpertiseAndIntegration />
      <PerspectiveBeforePrescription />
      <CtaBlock />
    </>
  );
}
