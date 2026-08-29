import type { Metadata } from 'next';

export const SITE_NAME = 'ProdX Studio';
// The apex domain redirects to www in production. Keep every canonical,
// structured-data, sitemap, and image URL on the final (200) hostname so
// crawlers do not receive conflicting site-level signals.
export const SITE_URL = 'https://www.prodxstudio.com';
export const DEFAULT_DESCRIPTION =
  'ProdX embeds as the product and technology team startups need—from product strategy and fractional CTO leadership to MVP development and scale.';

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  index?: boolean;
};

export const absoluteUrl = (path = '/') => new URL(path, SITE_URL).toString();

export const buildPageMetadata = ({
  title,
  description,
  path,
  index = true,
}: PageMetadataOptions): Metadata => ({
  title,
  description,
  alternates: {
    canonical: path,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: path,
    siteName: SITE_NAME,
    title,
    description,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'ProdX Studio — embedded product and technology team for startups',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/opengraph-image'],
  },
  robots: {
    index,
    follow: true,
    googleBot: {
      index,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
});

export const SERVICE_SEO: Record<string, { title: string; description: string }> = {
  strategy: {
    title: 'Fractional CTO Services for Startups',
    description:
      'Get fractional CTO leadership for product strategy, technical architecture, feasibility, infrastructure, and a startup roadmap built to scale.',
  },
  design: {
    title: 'Startup Product Design & MVP Prototyping',
    description:
      'Turn an early startup idea into clear user journeys, UX, a clickable prototype, and a focused MVP scope ready for engineering.',
  },
  development: {
    title: 'MVP & Startup Software Development',
    description:
      'Build and launch scalable web, mobile, backend, API, cloud, and AI products with an embedded senior startup engineering team.',
  },
  funding: {
    title: 'Fundraising Readiness & Tech Diligence',
    description:
      'Prepare your product roadmap, architecture, engineering strategy, metrics, and technical diligence story for the next fundraising milestone.',
  },
};
