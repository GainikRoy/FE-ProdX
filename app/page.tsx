import type { Metadata } from 'next';
import FounderPage from '../components/FounderPage';
import JsonLd from '../components/JsonLd';
import { absoluteUrl, buildPageMetadata, SITE_NAME } from '../lib/seo';

// Ecosystem overview is intentionally parked for now.
// import EcosystemPage from '../components/EcosystemPage';

export const metadata: Metadata = buildPageMetadata({
  title: 'Startup Product Development & Fractional CTO | ProdX Studio',
  description:
    'ProdX embeds as your fractional CTO, product, and engineering team—from startup idea or MVP to launch, fundraising readiness, and scale.',
  path: '/',
});

const organizationSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': `${absoluteUrl('/')}#organization`,
      name: SITE_NAME,
      alternateName: 'ProdXStudio',
      url: absoluteUrl('/'),
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/prodx-studio-icon-512.png'),
        contentUrl: absoluteUrl('/prodx-studio-icon-512.png'),
        width: 512,
        height: 512,
        caption: 'ProdX Studio',
      },
      image: absoluteUrl('/prodx-studio-icon-512.png'),
      sameAs: ['https://www.instagram.com/prodxstudio/'],
      description:
        'An embedded product and technology partner providing fractional CTO leadership, product strategy, UX, software engineering, automation, and fundraising readiness for startups.',
      email: 'hello@prodxstudio.com',
      telephone: ['+91-72176-45873', '+91-98971-32897'],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'CorporatEdge Cyber Hub, Level 1, Building 10A, DLF Cyber City',
        addressLocality: 'Gurugram',
        addressRegion: 'Haryana',
        postalCode: '122002',
        addressCountry: 'IN',
      },
      areaServed: ['India', 'Worldwide'],
      knowsAbout: [
        'Fractional CTO services',
        'Startup product development',
        'MVP development',
        'Product design',
        'Software engineering',
        'Cloud architecture',
        'Technical due diligence',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${absoluteUrl('/')}#website`,
      url: absoluteUrl('/'),
      name: SITE_NAME,
      alternateName: ['ProdXStudio', 'ProdX Product Incubator'],
      publisher: { '@id': `${absoluteUrl('/')}#organization` },
      inLanguage: 'en-IN',
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <FounderPage />
    </>
  );
}
