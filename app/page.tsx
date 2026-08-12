import type { Metadata } from 'next';
import FounderPage from '../components/FounderPage';

// Ecosystem overview is intentionally parked for now.
// import EcosystemPage from '../components/EcosystemPage';

export const metadata: Metadata = {
  title: 'Your Product & Technology Team — ProdX Studio',
  description: 'ProdX embeds as your CTO, product, and engineering team—from idea or MVP to launch, fundraising readiness, and scale.',
};

export default function HomePage() {
  return <FounderPage />;
}
