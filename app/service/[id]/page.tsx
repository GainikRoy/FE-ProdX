import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DETAILED_SERVICES } from '../../../constants';
import JsonLd from '../../../components/JsonLd';
import { SERVICE_DEPTH } from '../../../lib/serviceDepth';
import { absoluteUrl, buildPageMetadata, SERVICE_SEO } from '../../../lib/seo';
import ServiceDetailView from './ServiceDetailView';

export function generateStaticParams() {
  return Object.keys(DETAILED_SERVICES).map((id) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const seo = SERVICE_SEO[id];

  if (!seo) {
    return buildPageMetadata({
      title: 'Service Not Found',
      description: 'The requested ProdX Studio service could not be found.',
      path: `/service/${id}`,
      index: false,
    });
  }

  return buildPageMetadata({ ...seo, path: `/service/${id}` });
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const service = DETAILED_SERVICES[id];
  const seo = SERVICE_SEO[id];

  if (!service || !seo) notFound();

  const serviceUrl = absoluteUrl(`/service/${id}`);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${serviceUrl}#service`,
        name: seo.title,
        serviceType: service.title,
        description: seo.description,
        url: serviceUrl,
        provider: { '@id': `${absoluteUrl('/')}#organization` },
        areaServed: ['India', 'Worldwide'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${service.title} capabilities`,
          itemListElement: service.offerings.map((offering) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: offering.title,
              description: offering.description,
            },
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'ProdX Studio', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: service.title, item: serviceUrl },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <ServiceDetailView service={service} depth={SERVICE_DEPTH[id]} />
    </>
  );
}
