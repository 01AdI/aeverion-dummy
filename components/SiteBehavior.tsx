'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { initSite } from '@/lib/behavior';

/** Wires up the interactive behaviour (menu, carousels, reveal, pictures) and re-wires it after every page change. */
export default function SiteBehavior() {
  const pathname = usePathname();
  useEffect(() => initSite(), [pathname]);
  return null;
}
