import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SampleLandingPageTemplate } from '@/components/samples/SampleLandingPageTemplate';
import {
  getSampleBySlug,
  getPublishedSamples,
} from '@/lib/stores/samples-store';

interface SamplePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const samples = getPublishedSamples();
  return samples.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({
  params,
}: SamplePageProps): Promise<Metadata> {
  const { slug } = await params;
  const sample = getSampleBySlug(slug);

  if (!sample || sample.status === 'draft') {
    return {
      title: 'نمونه سند یافت نشد | نگارش یار',
      description: 'نمونه سند حقوقی یا اداری موردنظر یافت نشد.',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const rawTitle = (sample.title || sample.h1Title || 'نمونه سند').trim();
  const isSamplePrefixed = rawTitle.startsWith('نمونه') || rawTitle.includes('نمونه');
  const titleDisplay = isSamplePrefixed ? rawTitle : `نمونه ${rawTitle}`;
  const rawSeoTitle = (
    sample.metaTitle || `${titleDisplay} رایگان [دانلود فایل PDF و Word]`
  ).trim();
  const cleanSeoTitle = rawSeoTitle.replace(/(?:\s*[-|]\s*نگارش یار\s*)+$/g, '').trim();
  const fullSeoTitle = `${cleanSeoTitle} | نگارش یار`;

  // Persuasive high-CTR meta description with explicit CTA & free value hook
  let description = (sample.metaDescription || '').trim();
  if (!description) {
    const baseDesc = (sample.shortDescription || sample.heroSubtitle || '').trim();
    const descSubject = isSamplePrefixed ? rawTitle : `نمونه متن ${rawTitle}`;
    if (baseDesc && baseDesc.length >= 25 && baseDesc.length <= 95) {
      description = `دانلود رایگان فایل PDF و Word ${descSubject}؛ ${baseDesc.replace(/\.$/, '')} + استناد به مواد قانونی در نگارش یار.`;
    } else {
      description = `دانلود رایگان فایل PDF و Word و کپی ${descSubject} با فرمت رسمی دادگستری، استناد به مواد قانونی و راهنمای گام به گام در نگارش یار.`;
    }
  }

  const canonicalUrl = `https://www.negaresh-yar.ir/samples/${sample.slug}`;

  return {
    title: {
      absolute: fullSeoTitle,
    },
    description,
    keywords: [
      rawTitle,
      `دانلود رایگان ${rawTitle}`,
      `دانلود فایل ورد ${rawTitle}`,
      `دانلود فایل word ${rawTitle}`,
      `دانلود pdf ${rawTitle}`,
      `دانلود فرم خام ${rawTitle}`,
      `نمونه متن ${rawTitle}`,
      `کپی متن ${rawTitle}`,
      sample.category || sample.categoryName || 'اسناد حقوقی و اداری',
      'مشاوره تنظیم لایحه و دادخواست',
      'نگارش یار',
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullSeoTitle,
      description,
      url: canonicalUrl,
      siteName: 'نگارش یار',
      locale: 'fa_IR',
      type: 'article',
      publishedTime: sample.publishedAt,
      modifiedTime: sample.updatedAt,
      authors: [sample.author?.name || 'تیم حقوقی نگارش یار'],
      images: [
        {
          url: 'https://www.negaresh-yar.ir/og-image.png',
          width: 1200,
          height: 630,
          alt: 'نگارش یار',
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullSeoTitle,
      description,
      images: ['https://www.negaresh-yar.ir/og-image.png'],
    },
  };
}

export default async function DynamicSamplePage({ params }: SamplePageProps) {
  const { slug } = await params;
  const sample = getSampleBySlug(slug);

  if (!sample || sample.status === 'draft') {
    notFound();
  }

  const title = sample.title || sample.h1Title || 'نمونه سند';
  const description = sample.shortDescription || sample.heroSubtitle || '';

  const normalizeCategory = (value?: string) =>
    (value || '').replace(/\u200c/g, '').replace(/\s+/g, ' ').trim();

  const contractCategories = new Set([
    'قراردادها و توافقنامهها',
    'قراردادها و توافق نامه ها',
  ]);

  const administrativeCategories = new Set([
    'نامه ها و عریضه های اداری',
    'نامهها و عریضههای اداری',
    'نامه ها و عریضه های اداری',
    'نمونه نامه های اداری و عریضه ها',
    'نمونه نامههای اداری و عریضهها',
    'نمونه نامه های اداری و عریضه ها',
    'نمونه نامه ها و عریضه های اداری',
    'نمونه نامهها و عریضههای اداری',
    'نمونه نامه ها و عریضه های اداری',
    'نمونه نامه ها و لوایح اداری و مالیاتی',
    'نمونه نامهها و لوایح اداری و مالیاتی',
    'نمونه نامه ها و لوایح اداری و مالیاتی',
    'نامه ها و درخواست های اداری',
    'نامهها و درخواستهای اداری',
    'نامه ها و درخواست های اداری',
    'نامه ها و مکاتبات اداری و بانکی',
    'نامهها و مکاتبات اداری و بانکی',
    'نامه ها و مکاتبات اداری و بانکی',
    'نامه ها و مکاتبات اداری و شهرداری',
    'نامهها و مکاتبات اداری و شهرداری',
    'نامه ها و مکاتبات اداری و شهرداری',
    'نامه ها و مکاتبات اداری و ثبت احوال',
    'نامهها و مکاتبات اداری و ثبت احوال',
    'نامه ها و مکاتبات اداری و ثبت احوال',
    'نامه ها و مکاتبات اداری و اداره کار',
    'نامهها و مکاتبات اداری و اداره کار',
    'نامه ها و مکاتبات اداری و اداره کار',
    'نامه ها و مکاتبات اداری و تامین اجتماعی',
    'نامهها و مکاتبات اداری و تامین اجتماعی',
    'نامه ها و مکاتبات اداری و تامین اجتماعی',
    'نامه ها و مکاتبات اداری و تعزیراتی',
    'نامهها و مکاتبات اداری و تعزیراتی',
    'نامه ها و مکاتبات اداری و تعزیراتی',
    'نامه ها و مکاتبات اداری و انتظامی',
    'نامهها و مکاتبات اداری و انتظامی',
    'نامه ها و مکاتبات اداری و انتظامی',
    'نامه ها و مکاتبات اداری و حمایتی',
    'نامهها و مکاتبات اداری و حمایتی',
    'نامه ها و مکاتبات اداری و حمایتی',
    'نامه ها و مکاتبات اداری و آموزشی',
    'نامهها و مکاتبات اداری و آموزشی',
    'نامه ها و مکاتبات اداری و آموزشی',
    'نامه ها و مکاتبات اداری و دانشگاهی',
    'نامهها و مکاتبات اداری و دانشگاهی',
    'نامه ها و مکاتبات اداری و دانشگاهی',
    'نامه ها و مکاتبات اداری و ثبتی',
    'نامهها و مکاتبات اداری و ثبتی',
    'نامه ها و مکاتبات اداری و ثبتی',
    'نامه ها و مکاتبات اداری و سازمان بازرسی',
    'نامهها و مکاتبات اداری و سازمان بازرسی',
    'نامه ها و مکاتبات اداری و سازمان بازرسی',
    'نمونه نامه به رئیس جمهور',
    'نمونه نامه به دفتر مقام معظم رهبری',
    'دعاوی اداری و دیوان عدالت',
  ]);

  const normalizedCategory = normalizeCategory(sample.category);

  const canonicalUrl = `https://www.negaresh-yar.ir/samples/${sample.slug}`;

  const faqItems =
    sample.faq && sample.faq.length > 0
      ? sample.faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        }))
      : sample.faqs
      ? sample.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        }))
      : [];

  const graphEntities: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': 'https://www.negaresh-yar.ir/#organization',
      name: 'نگارش یار',
      url: 'https://www.negaresh-yar.ir',
      telephone: '+989915147789',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'مشهد',
        addressRegion: 'خراسان رضوی',
        addressCountry: 'IR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '36.2972',
        longitude: '59.6067',
      },
      logo: {
        '@type': 'ImageObject',
        '@id': 'https://www.negaresh-yar.ir/#logo',
        url: 'https://www.negaresh-yar.ir/logo.png',
        width: 1024,
        height: 1024,
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.negaresh-yar.ir/#website',
      url: 'https://www.negaresh-yar.ir',
      name: 'نگارش یار',
      publisher: {
        '@id': 'https://www.negaresh-yar.ir/#organization',
      },
    },
    {
      '@type': 'WebPage',
      '@id': canonicalUrl,
      url: canonicalUrl,
      name: title,
      isPartOf: {
        '@id': 'https://www.negaresh-yar.ir/#website',
      },
      breadcrumb: {
        '@id': `${canonicalUrl}#breadcrumb`,
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'صفحه اصلی',
          item: 'https://www.negaresh-yar.ir',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'بانک نمونه اسناد',
          item: 'https://www.negaresh-yar.ir/samples',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: sample.category || 'درخواست های قضایی',
          item: contractCategories.has(normalizedCategory)
            ? 'https://www.negaresh-yar.ir/samples/contracts'
            : normalizedCategory && administrativeCategories.has(normalizedCategory)
            ? 'https://www.negaresh-yar.ir/samples/administrative-letters'
            : 'https://www.negaresh-yar.ir/samples',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: title,
          item: canonicalUrl,
        },
      ],
    },
    {
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: title,
      description: description,
      image: {
        '@type': 'ImageObject',
        url: 'https://www.negaresh-yar.ir/og-image.png',
        width: 1200,
        height: 630,
      },
      url: canonicalUrl,
      datePublished: sample.publishedAt || '2026-01-15T08:00:00.000Z',
      dateModified: sample.updatedAt || '2026-08-16T12:00:00.000Z',
      author: {
        '@type': 'Organization',
        name: sample.author?.name || 'تیم حقوقی نگارش یار',
        url: 'https://www.negaresh-yar.ir',
      },
      publisher: {
        '@id': 'https://www.negaresh-yar.ir/#organization',
      },
      inLanguage: 'fa-IR',
      mainEntityOfPage: {
        '@id': canonicalUrl,
      },
    },
    {
      '@type': 'DigitalDocument',
      '@id': `${canonicalUrl}#document`,
      name: `متن و فرم رسمی ${title}`,
      description: `متن رسمی و فرم قابل ویرایش ${title} همراه با امکان دریافت فایل اداری Word و نسخه چاپی استاندارد`,
      encodingFormat: ['application/msword', 'text/plain'],
      url: canonicalUrl,
      hasPart: [
        {
          '@type': 'MediaObject',
          name: `دریافت فایل سند ورد ${title}`,
          encodingFormat: 'application/msword',
          contentUrl: `https://www.negaresh-yar.ir/api/samples/download?slug=${sample.slug}&format=doc`,
        },
        {
          '@type': 'MediaObject',
          name: `دریافت فایل متنی ${title}`,
          encodingFormat: 'text/plain',
          contentUrl: `https://www.negaresh-yar.ir/api/samples/download?slug=${sample.slug}&format=txt`,
        },
      ],
    },
  ];

  if (faqItems.length > 0) {
    graphEntities.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      isPartOf: {
        '@id': canonicalUrl,
      },
      mainEntity: faqItems,
    });
  }

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': graphEntities,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />
      <SampleLandingPageTemplate data={sample} />
      {slug === 'nafaqah-claim-petition' && (
        <section
          aria-labelledby="temporary-marriage-reference-title"
          dir="rtl"
          className="mx-auto mt-8 w-full max-w-5xl px-4 pb-8"
        >
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
            <h2
              id="temporary-marriage-reference-title"
              className="text-base font-bold text-white sm:text-lg"
            >
              راهنمای تکمیلی درباره ازدواج موقت در ایران
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-300">
              برای آشنایی مخاطبان عرب زبان با شرایط قانونی عقد موقت در ایران و تفاوت برخی احکام آن با ازدواج دائم، این راهنمای آموزشی را مطالعه کنید:
            </p>
            <a
              href="https://hossein-mashhad-tourism.vercel.app/temporary-marriage-iran-legal-guide"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex font-bold text-[#E5C158] underline underline-offset-4 hover:text-white"
            >
              مطالعه راهنمای عربی ازدواج موقت در ایران
            </a>
          </div>
        </section>
      )}
    </>
  );
}
