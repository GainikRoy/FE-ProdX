import type { Metadata } from 'next';
import FounderPage from '../../components/FounderPage';
import { buildPageMetadata } from '../../lib/seo';

// Legacy alias retained for existing links. Search engines are directed to the
// homepage, which is the single indexable version of this content.
export const metadata: Metadata = buildPageMetadata({
  title: 'Startup Product Development & Fractional CTO',
  description:
    'ProdX embeds as your fractional CTO, product, and engineering team—from startup idea or MVP to launch, fundraising readiness, and scale.',
  path: '/',
  index: false,
});

export default function ProductIncubatorPage() {
  return <FounderPage />;
}
