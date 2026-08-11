import type { Metadata } from 'next';
import FounderPage from '../../components/FounderPage';

export const metadata: Metadata = {
  title: 'Product Incubator — ProdX Studio',
  description: 'Product strategy, engineering, automation, and capital readiness—in one embedded team from day one.',
};

export default function ProductIncubatorPage() {
  return <FounderPage />;
}
