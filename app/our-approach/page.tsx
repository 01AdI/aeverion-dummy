import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Hero from './_sections/Hero';
import Intro from './_sections/Intro';
import LandAndOpportunity from './_sections/LandAndOpportunity';
import DevelopmentStrategy from './_sections/DevelopmentStrategy';
import BrandAndMarket from './_sections/BrandAndMarket';
import SalesAndPerformance from './_sections/SalesAndPerformance';
import Customer from './_sections/Customer';
import CtaBlock from '@/components/CtaBlock';

export const metadata: Metadata = pageMeta({
  title: 'Our Approach · Aeverion',
  description: 'Ideas for a changing real estate landscape.',
  path: '/our-approach',
});

export default function Page() {
  return (
    <>
      <Hero />
      <Intro />
      <LandAndOpportunity />
      <DevelopmentStrategy />
      <BrandAndMarket />
      <SalesAndPerformance />
      <Customer />
      <CtaBlock />
    </>
  );
}
