import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Hero from './_sections/Hero';
import ApplicationForm from './_sections/ApplicationForm';

export const metadata: Metadata = pageMeta({
  title: 'Careers · Aeverion',
  description:
    'Work with Aeverion. We welcome introductions from thoughtful people who care about real estate, markets and better decisions.',
  path: '/careers',
});

export default function Page() {
  return (
    <>
      <Hero />
      <ApplicationForm />
    </>
  );
}
