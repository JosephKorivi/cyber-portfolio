import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/site';
import { socLab } from '@/data/socLab';

export default function sitemap(): MetadataRoute.Sitemap {
  return siteUrl ? ['/', socLab.path].map((path) => ({ url: new URL(path, siteUrl).href })) : [];
}
