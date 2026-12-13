import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Hero from './_sections/Hero';
import CreatedAround from './_sections/CreatedAround';
import NotToReplaceExpertise from './_sections/NotToReplaceExpertise';
import EnduringValue from './_sections/EnduringValue';
import PerspectiveShapesPerformance from './_sections/PerspectiveShapesPerformance';
import CtaBlock from '@/components/CtaBlock';

export const metadata: Metadata = pageMeta({
  title: 'About Us · Aeverion',
  description: 'Created around a simple observation. The Aeverion perspective, how we think and who leads it.',
  path: '/about',
});

export default function Page() {
  return (
    <>
      <Hero />
      <CreatedAround />
      <NotToReplaceExpertise />
      <EnduringValue />
      <PerspectiveShapesPerformance />
      <CtaBlock />
    </>
  );
}
