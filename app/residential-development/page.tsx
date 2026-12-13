import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Hero from './_sections/Hero';
import InterconnectedDecisions from './_sections/InterconnectedDecisions';
import DesignToDelivery from './_sections/DesignToDelivery';
import SpecialistCapability from './_sections/SpecialistCapability';
import Partnership from './_sections/Partnership';
import CtaBlock from '@/components/CtaBlock';

export const metadata: Metadata = pageMeta({
  title: 'Residential Development · Aeverion',
  description: 'From Design to Delivery. Working alongside developers across the development journey.',
  path: '/residential-development',
});

export default function Page() {
  return (
    <>
      <Hero />
      <InterconnectedDecisions />
      <DesignToDelivery />
      <SpecialistCapability />
      <Partnership />
      <CtaBlock
        heading={'What comes next deserves a considered conversation.'}
        text={
          'Whether it is a land opportunity, an upcoming residential development, a strategic business priority or the need for greater alignment across an existing development, we welcome conversations with organisations that share a long-term perspective.'
        }
        href="/connect#residential"
        label={'Discuss a Development'}
      />
    </>
  );
}
