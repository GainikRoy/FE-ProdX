import { DETAILED_SERVICES } from '../../../constants';
import ServiceDetailView from './ServiceDetailView';

export function generateStaticParams() {
  return Object.keys(DETAILED_SERVICES).map((id) => ({ id }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ServiceDetailView service={DETAILED_SERVICES[id]} />;
}
