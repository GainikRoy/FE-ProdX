import type { Metadata } from 'next';
import EcosystemPage from '../components/EcosystemPage';

export const metadata: Metadata = {
  title: 'The ProdX Ecosystem — Build, Grow, Operate',
  description: 'Product incubation, connected marketing, and D2C operational infrastructure across one company-building ecosystem.',
};

export default function HomePage() {
  return <EcosystemPage />;
}
