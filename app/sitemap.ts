import type { MetadataRoute } from 'next';
import { absoluteUrl } from '../lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-08-13');

  return [
    { url: absoluteUrl('/'), lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: absoluteUrl('/marketing'), lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/service/strategy'), lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/service/design'), lastModified, changeFrequency: 'monthly', priority: 0.75 },
    { url: absoluteUrl('/service/development'), lastModified, changeFrequency: 'monthly', priority: 0.85 },
    { url: absoluteUrl('/service/funding'), lastModified, changeFrequency: 'monthly', priority: 0.65 },
  ];
}
