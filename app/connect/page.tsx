import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Hero from './_sections/Hero';
import ChooseConversation from './_sections/ChooseConversation';
import WriteOrCall from './_sections/WriteOrCall';

export const metadata: Metadata = pageMeta({
  title: 'Connect · Aeverion',
  description: 'The right opportunities begin with the right conversations.',
  path: '/connect',
});

export default function Page() {
  return (
    <>
      <Hero />
      <ChooseConversation />
      {/* <WriteOrCall /> */}
    </>
  );
}
