import type { Metadata } from 'next';
import { Suspense } from 'react';
import StartBuildingForm from './StartBuildingForm';
import { buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Scope Your Startup Product',
  description:
    'Tell ProdX what you are building and start a focused conversation about your product scope, technical direction, MVP, or growth challenge.',
  path: '/start-building',
  index: false,
});

export default function StartBuildingPage() {
  return (
    <Suspense>
      <StartBuildingForm />
    </Suspense>
  );
}
