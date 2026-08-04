import type { Metadata } from 'next';
import { Suspense } from 'react';
import StartBuildingForm from './StartBuildingForm';

export const metadata: Metadata = {
  title: 'Start Building — ProdXStudio',
  description: 'Tell us what you’re building. One working session on your idea, and you leave with a written MVP scope and a build estimate.',
};

export default function StartBuildingPage() {
  return (
    <Suspense>
      <StartBuildingForm />
    </Suspense>
  );
}
