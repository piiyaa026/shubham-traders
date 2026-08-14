import type { MetadataRoute } from 'next';
import { site } from '@/constants/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', 'about', 'services', 'products', 'process', 'machines', 'quality', 'gallery', 'contact', 'inquiry'];
  const base = 'https://shubhamtraders.in';

  return pages.map((page) => ({
    url: `${base}/${page}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: page === '' ? 1 : 0.8,
  }));
}
