// src/pages/home/index.tsx
import React, { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import {
  HeroLazy,
  AboutUsTeaserLazy,
  OurProjectsLazy,
  Top5Lazy,
  TestimonialsLazy,
} from './lazySections';

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <HeroLazy />
      </Suspense>

      <Suspense fallback={<Skeleton className="h-32 w-full" />}>
        <AboutUsTeaserLazy />
      </Suspense>

      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <OurProjectsLazy />
      </Suspense>

      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <Top5Lazy />
      </Suspense>

      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <TestimonialsLazy />
      </Suspense>
    </>
  );
}