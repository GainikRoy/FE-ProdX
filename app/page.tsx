import type { Metadata } from 'next';
import FounderPage from '../components/FounderPage';

// Ecosystem overview is intentionally parked for now.
// import EcosystemPage from '../components/EcosystemPage';

export const metadata: Metadata = {
  title: 'Product Incubator — ProdX Studio',
  description: 'Product strategy, engineering, automation, and capital readiness—in one embedded team from day one.',
};

export default function HomePage() {
  return <FounderPage />;
}
