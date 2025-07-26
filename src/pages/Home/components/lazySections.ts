// src/pages/home/lazySections.ts
import { lazy } from 'react';

export const HeroLazy          = lazy(() => import('./Hero'));
export const AboutUsTeaserLazy = lazy(() => import('./AboutUsTeaser'));
export const OurProjectsLazy   = lazy(() => import('./OurProjectsMainPage'));
export const Top5Lazy          = lazy(() => import('./Top5'));
export const TestimonialsLazy  = lazy(() => import('./Testimonials'));