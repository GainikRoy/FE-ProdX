import type { Metadata } from 'next';
import FounderPage from '../../components/FounderPage';
import { buildPageMetadata } from '../../lib/seo';

// Legacy alias retained for existing links. The canonical points search engines
// at the homepage, the single indexable version of this content. Do not add
// noindex here: Google advises against mixing noindex with a cross-page canonical.
export const metadata: Metadata = buildPageMetadata({
  title: 'Startup Product Development & Fractional CTO',
  description:
    'ProdX embeds as your fractional CTO, product, and engineering team—from startup idea or MVP to launch, fundraising readiness, and scale.',
  path: '/',
});

export default function ProductIncubatorPage() {
  return <FounderPage />;
}
