import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Keep admin pages crawlable so Google can read their noindex metadata and headers.
      // API endpoints remain disallowed because they are not indexable content pages.
      disallow: ['/api/'],
    },
    sitemap: 'https://www.negaresh-yar.ir/sitemap.xml',
  };
}
