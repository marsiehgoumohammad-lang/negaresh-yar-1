import { MetadataRoute } from 'next';
import { getPublishedArticles } from '@/lib/stores/articles-store';
import { getPublishedSamples } from '@/lib/stores/samples-store';
import { ALL_LAWYER_CITIES } from '@/data/lawyers/lawyer-referral-cities';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.negaresh-yar.ir';

  // Static / Core routes
  const coreRoutes = [
    '',
    '/services',
    '/samples',
    '/samples/contracts',
    '/samples/administrative-letters',
    '/knowledge',
    '/request',
    '/contact',
    '/ai-interpreter',
    '/lawyer-referral',
    '/lawyer-partnership',
  ].map((route) => ({
    url: route === '' ? `${baseUrl}/` : `${baseUrl}${route}`,
    changeFrequency: 'weekly' as const,
    priority:
      route === ''
        ? 1.0
        : route === '/samples/contracts' || route === '/samples/administrative-letters'
          ? 0.95
          : route === '/lawyer-referral'
            ? 0.95
            : route === '/contact'
              ? 0.8
              : 0.9,
  }));

  // Lawyer Referral City Landing Pages (31 Provincial Capitals)
  const lawyerCityRoutes = ALL_LAWYER_CITIES.map((city) => ({
    url: `${baseUrl}/lawyer-referral/${city.slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  // Services priority routes (25 routes)
  const serviceSlugs = [
    'administrative-letter',
    'appeal',
    'bail-reduction',
    'bail-to-surety',
    'check-claim',
    'citizenship-and-civil-registration',
    'conditional-release',
    'content-marketing-seo',
    'contract-drafting',
    'cybercrime-complaint',
    'court-document-explainer',
    'document-writing',
    'electronic-tag-request',
    'expert-opinion-objection',
    'false-witness-inquiry',
    'family-lawyer',
    'free-legal-consultation',
    'government-auctions',
    'impounded-assets-auction',
    'impounded-assets-auction-delivery',
    'insolvency-court-fee',
    'insolvency-from-judgment',
    'insolvency-petition',
    'judgment-enforcement',
    'judiciary-auction',
    'leader-office-letter',
    'legal-brief',
    'legal-notice',
    'letter-to-governor',
    'letter-to-tax-office',
    'mahrieh-claim',
    'mashhad',
    'objection-absent-judgment',
    'objection-non-prosecution-order',
    'online-cafe',
    'petition-writing',
    'president-letter',
    'property-lease-eviction',
    'real-estate-lawyer',
  ];

  const serviceRoutes = serviceSlugs.map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  // Dynamic Sample document routes (automatically retrieved from Samples Store)
  const publishedSamples = getPublishedSamples();
  const sampleRoutes = publishedSamples.map((sample) => {
    const updatedAt = sample.updatedAt ? new Date(sample.updatedAt) : undefined;
    return {
      url: `${baseUrl}/samples/${sample.slug}`,
      ...(updatedAt && !Number.isNaN(updatedAt.getTime())
        ? { lastModified: updatedAt }
        : {}),
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    };
  });

  // Dynamic Knowledge article routes (only published articles from Single Source of Truth)
  const publishedArticles = await getPublishedArticles();
  const knowledgeRoutes = publishedArticles.map((art) => {
    const updatedAt = art.updatedAt ? new Date(art.updatedAt) : undefined;
    return {
      url: `${baseUrl}/knowledge/${art.slug}`,
      ...(updatedAt && !Number.isNaN(updatedAt.getTime())
        ? { lastModified: updatedAt }
        : {}),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    };
  });

  return [
    ...coreRoutes,
    ...lawyerCityRoutes,
    ...serviceRoutes,
    ...sampleRoutes,
    ...knowledgeRoutes,
  ];
}
