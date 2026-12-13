import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Hero from './_sections/Hero';
import MasterBrand from './_sections/MasterBrand';
import SamePrinciple from './_sections/SamePrinciple';
import TwoAreasIntro from './_sections/TwoAreasIntro';
import ServiceCards from './_sections/ServiceCards';
import CtaBlock from '@/components/CtaBlock';

export const metadata: Metadata = pageMeta({
  title: 'Services · Aeverion',
  description: 'Two businesses. One real estate perspective.',
  path: '/what-we-do',
});

export default function Page() {
  return (
    <>
      <Hero />
      <MasterBrand />
      <SamePrinciple />
      <TwoAreasIntro />
      <ServiceCards />
      <CtaBlock />
    </>
  );
}
