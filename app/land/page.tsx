import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Hero from './_sections/Hero';
import LandCarriesValue from './_sections/LandCarriesValue';
import LandCapabilities from './_sections/LandCapabilities';
import ConnectingOpportunity from './_sections/ConnectingOpportunity';
import CtaBlock from '@/components/CtaBlock';

export const metadata: Metadata = pageMeta({
  title: 'Land · Aeverion',
  description: 'Where opportunity begins. Land carries value. Understanding its possibilities creates opportunity.',
  path: '/land',
});

export default function Page() {
  return (
    <>
      <Hero />
      <LandCarriesValue />
      <LandCapabilities />
      <ConnectingOpportunity />
      <CtaBlock
        heading={'Have an opportunity worth exploring?'}
        text={
          'We welcome conversations around land opportunities where market understanding, development perspective and strategic relationships can contribute to the next stage.'
        }
        href="/connect#land"
        label={'Speak with Aeverion Land'}
      />
    </>
  );
}
