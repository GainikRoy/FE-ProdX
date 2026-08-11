import type { Metadata } from 'next';
import D2CMarketingPage from '../../components/D2CMarketingPage';

export const metadata: Metadata = {
  title: 'Marketing & Growth — ProdX Studio',
  description: 'The integrated strategy, creative, acquisition, and retention system behind a consistently repeated ₹0 to ₹1 Cr growth pattern.',
};

export default function Page() {
  return <D2CMarketingPage />;
}
