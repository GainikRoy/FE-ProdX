import type { Metadata } from 'next';
import FounderPage from '../../components/FounderPage';

export const metadata: Metadata = {
  title: 'Your Product & Technology Team — ProdX Studio',
  description: 'ProdX embeds as your CTO, product, and engineering team—from idea or MVP to launch, fundraising readiness, and scale.',
};

export default function ProductIncubatorPage() {
  return <FounderPage />;
}
