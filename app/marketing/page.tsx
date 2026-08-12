import type { Metadata } from 'next';
import D2CMarketingPage from '../../components/D2CMarketingPage';
import JsonLd from '../../components/JsonLd';
import { absoluteUrl, buildPageMetadata } from '../../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'D2C Growth Marketing Agency India',
  description:
    'An embedded D2C growth marketing team for strategy, creative, paid acquisition, conversion, retention, analytics, and scalable revenue systems.',
  path: '/marketing',
});

const marketingServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${absoluteUrl('/marketing')}#service`,
  name: 'D2C Growth Marketing',
  serviceType: 'D2C growth marketing services',
  description:
    'An integrated growth marketing system covering positioning, creative, paid acquisition, conversion, retention, analytics, and automation for D2C brands.',
  provider: { '@id': `${absoluteUrl('/')}#organization` },
  areaServed: { '@type': 'Country', name: 'India' },
  url: absoluteUrl('/marketing'),
};

export default function Page() {
  return (
    <>
      <JsonLd data={marketingServiceSchema} />
      <D2CMarketingPage />
    </>
  );
}
