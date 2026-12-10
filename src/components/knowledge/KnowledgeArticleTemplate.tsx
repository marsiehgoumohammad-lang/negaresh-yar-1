'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Container } from '@/components/ui/container';
import {
  BookOpen,
  Sparkles,
  Clock,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Send,
  Share2,
  FileText,
  ShieldCheck,
  ChevronDown,
  Check,
  Award,
  UserCheck,
  ArrowLeft,
  ListOrdered,
  FileCheck2,
  Scale,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';
import { KnowledgeArticleData } from '@/data/knowledge/types';
import { ThreeServiceDiscovery } from '@/components/common/ThreeServiceDiscovery';
import { PreferredSourceCTA } from '@/components/common/PreferredSourceCTA';
import { CourthouseMapSection } from '@/components/lawyers/CourthouseMapSection';

const breaks = [
  -61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178,
];

export function isLeapJalaaliYear(jy: number): boolean {
  const bl = breaks.length;
  let jp = breaks[0];
  let jump = 0;
  let n = 0;

  if (jy < jp || jy >= breaks[bl - 1]) return false;

  for (let i = 1; i < bl; i += 1) {
    const jm_val = breaks[i];
    jump = jm_val - jp;
    if (jy < jm_val) break;
    jp = jm_val;
  }
  n = jy - jp;

  if (jump - n < 6) n = n - jump + Math.floor((jump + 4) / 33) * 33;
  let leap = (((n + 1) % 33) - 1) % 4;
  if (leap === -1) leap = 4;

  return leap === 0;
}

export function isValidJalaaliDate(jy: number, jm: number, jd: number): boolean {
  if (jy < 1200 || jy > 1500) return false;
  if (jm < 1 || jm > 12) return false;
  if (jd < 1) return false;
  if (jm <= 6 && jd > 31) return false;
  if (jm >= 7 && jm <= 11 && jd > 30) return false;
  if (jm === 12) {
    const isLeap = isLeapJalaaliYear(jy);
    if (isLeap && jd > 30) return false;
    if (!isLeap && jd > 29) return false;
  }
  return true;
}

export function isLeapGregorianYear(gy: number): boolean {
  return (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0;
}

export function isValidGregorianDate(gy: number, gm: number, gd: number): boolean {
  if (gy < 1000 || gy > 9999) return false;
  if (gm < 1 || gm > 12) return false;
  if (gd < 1) return false;
  const daysInMonths = [0, 31, isLeapGregorianYear(gy) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (gd > daysInMonths[gm]) return false;
  return true;
}

export function jalaliToGregorian(jy: number, jm: number, jd: number): string {
  jy += 1595;
  let days = -355668 + 365 * jy + Math.floor(jy / 33) * 8 + Math.floor(((jy % 33) + 3) / 4) + jd;
  if (jm < 7) {
    days += (jm - 1) * 31;
  } else {
    days += (jm - 7) * 30 + 186;
  }
  let gy = 400 * Math.floor(days / 146097);
  days %= 146097;
  if (days > 36524) {
    days -= 1;
    gy += 100 * Math.floor(days / 36524);
    days %= 36524;
    if (days >= 365) days += 1;
  }
  gy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days > 365) {
    days -= 1;
    gy += Math.floor(days / 365);
    days %= 365;
  }
  let gd = days + 1;
  const isLeap = isLeapGregorianYear(gy);
  const sal_a = isLeap
    ? [0, 31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    : [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let gm = 0;
  while (gm < 12 && gd > sal_a[gm + 1]) {
    gm += 1;
    gd -= sal_a[gm];
  }
  gm += 1;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${gy}-${pad(gm)}-${pad(gd)}`;
}

export function resolveIsoDate(val?: string | null): string | undefined {
  if (!val || typeof val !== 'string') return undefined;
  const trimmed = val.trim();
  if (!trimmed) return undefined;

  const normalized = trimmed
    .replace(/[۰-۹]/g, (w) => String.fromCharCode(w.charCodeAt(0) - 1728))
    .replace(/[٠-٩]/g, (w) => String.fromCharCode(w.charCodeAt(0) - 1584));

  // Check for Gregorian format: YYYY-MM-DD or YYYY/MM/DD (years 1800..2200), optional exact ISO time
  // Rejects mixed separators like 2024-09/29 and validates time/offset bounds
  const gregMatch = normalized.match(
    /^(\d{4})([-/])(\d{1,2})\2(\d{1,2})(?:[T\s](\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?(?:Z|([+-])(\d{2}):?(\d{2}))?)?$/
  );
  if (gregMatch) {
    const y = parseInt(gregMatch[1], 10);
    const m = parseInt(gregMatch[3], 10);
    const d = parseInt(gregMatch[4], 10);
    const hourStr = gregMatch[5];
    const minStr = gregMatch[6];
    const secStr = gregMatch[7];
    const tzHStr = gregMatch[9];
    const tzMStr = gregMatch[10];

    if (hourStr !== undefined && minStr !== undefined) {
      const hh = parseInt(hourStr, 10);
      const mm = parseInt(minStr, 10);
      if (hh < 0 || hh > 23 || mm < 0 || mm > 59) return undefined;
      if (secStr !== undefined) {
        const ss = parseInt(secStr, 10);
        if (ss < 0 || ss > 59) return undefined;
      }
    }

    if (tzHStr !== undefined && tzMStr !== undefined) {
      const th = parseInt(tzHStr, 10);
      const tm = parseInt(tzMStr, 10);
      // Valid RFC 3339 / ISO 8601 civil timezone offset range: -14:00 to +14:00
      // Any offset exceeding 14:00 (e.g. +14:01, -14:01, +15:00, +23:59) is rejected
      if (th < 0 || th > 14 || tm < 0 || tm > 59) return undefined;
      if (th === 14 && tm > 0) return undefined;
    }

    if (y >= 1800 && y <= 2200) {
      if (isValidGregorianDate(y, m, d)) {
        const pad = (n: number) => String(n).padStart(2, '0');
        return `${y}-${pad(m)}-${pad(d)}`;
      }
      return undefined; // Invalid Gregorian calendar date (e.g. 2026-06-31, 2025-02-29)
    }
  }

  // Check for Shamsi format: full string exact match YYYY/MM/DD or YYYY-MM-DD (years 1300..1500)
  // Rejects mixed separators like 1403/07-08
  const shamsiMatch = normalized.match(/^(\d{4})([-/])(\d{1,2})\2(\d{1,2})$/);
  if (shamsiMatch) {
    const jy = parseInt(shamsiMatch[1], 10);
    const jm = parseInt(shamsiMatch[3], 10);
    const jd = parseInt(shamsiMatch[4], 10);

    if (jy >= 1300 && jy <= 1500) {
      if (isValidJalaaliDate(jy, jm, jd)) {
        return jalaliToGregorian(jy, jm, jd);
      }
      return undefined; // Invalid Shamsi calendar date (e.g. 1405/12/30, 1403/07/31)
    }
  }

  // Approximate dates without day (e.g. 'مرداد ۱۴۰۵', '۱۴۰۵/۰۷') or unsupported formats are rejected
  return undefined;
}

export function KnowledgeArticleTemplate({ data }: { data: KnowledgeArticleData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const contextualNoticeLinks: Record<string, { heading: string; description: string; anchor: string }> = {
    'legal-self-service-guide': {
      heading: 'ابلاغیه قضایی را از کجا باید مشاهده و پیگیری کرد؟',
      description: 'اگر در جریان استفاده از خدمات قضایی با ابلاغیه روبه رو شده اید، این راهنما مسیر ورود به عدل ایران، تفاوت ثبت نام ثنا و سامانه ابلاغ و نحوه تشخیص مهلت قانونی را توضیح می دهد.',
      anchor: 'راهنمای مشاهده و پیگیری ابلاغیه ثنا',
    },
    'online-judicial-services-guide': {
      heading: 'راهنمای تکمیلی مشاهده ابلاغیه در سامانه ثنا',
      description: 'برای مشاهده اوراق ارسالی و فهم تفاوت تاریخ ابلاغ و تاریخ مشاهده، این راهنمای مرحله به مرحله را بخوانید؛ مهلت هر اقدام بر اساس نوع سند و قانون مربوط تعیین می شود.',
      anchor: 'مشاهده ابلاغیه در سامانه ثنا',
    },
    'corporate-self-service-portal': {
      heading: 'دسترسی به ابلاغیه های قضایی از درگاه عدل ایران',
      description: 'اگر برای پیگیری امور قضایی از خدمات الکترونیکی استفاده می کنید، در این راهنما تفاوت حساب ثنا و سامانه ابلاغ و مسیر امن مشاهده ابلاغیه را می خوانید.',
      anchor: 'ورود به سامانه ابلاغ و مشاهده ابلاغیه',
    },
    'how-to-appeal-court-decision': {
      heading: 'پیش از محاسبه مهلت اعتراض، تاریخ ابلاغ را بررسی کنید',
      description: 'مهلت واخواهی، تجدیدنظرخواهی و سایر اعتراض ها یکسان نیست. برای تشخیص تاریخ وصول و رؤیت اوراق و تفاوت ابلاغ واقعی و قانونی، راهنمای ابلاغیه ثنا را ببینید.',
      anchor: 'تفاوت ابلاغ واقعی و قانونی و مهلت اعتراض',
    },
    'how-to-read-court-verdict': {
      heading: 'تاریخ ابلاغ و مهلت اعتراض را در کنار متن دادنامه بررسی کنید',
      description: 'برای تشخیص مبدأ مهلت واخواهی یا تجدیدنظر، فقط متن رأی کافی نیست؛ نوع ابلاغ، تاریخ وصول و تاریخ مشاهده نیز باید بررسی شود.',
      anchor: 'راهنمای مشاهده ابلاغیه و تشخیص مهلت قانونی',
    },
    'cybercrime-complaint-guide': {
      heading: 'پیامک مشکوک با موضوع ابلاغ قضایی دریافت کرده اید؟',
      description: 'برای جلوگیری از ورود به پیوندهای جعلی، مسیر امن بررسی ابلاغیه در درگاه عدل ایران و نکات حفاظت از رمز ثنا و رمز یکبارمصرف را در این راهنما بخوانید.',
      anchor: 'روش امن بررسی پیامک ابلاغیه و ورود به عدل ایران',
    },
  };
  const contextualNoticeLink = contextualNoticeLinks[data.slug];

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  // Generate Unified Entity Graph Schema JSON-LD
  const canonicalUrl = `https://www.negaresh-yar.ir/knowledge/${data.slug}`;

  // Build Article Entity with actual dates, omitting fields if no valid date exists
  const articleEntity: Record<string, unknown> = {
    '@type': 'Article',
    '@id': `${canonicalUrl}#article`,
    isPartOf: {
      '@id': canonicalUrl,
    },
    headline: data.h1Title,
    description: data.heroSubtitle,
    image: {
      '@type': 'ImageObject',
      url: data.featuredImage?.url || 'https://www.negaresh-yar.ir/og-image.png',
      width: data.featuredImage?.width || 1200,
      height: data.featuredImage?.height || 675,
    },
    inLanguage: 'fa-IR',
    mainEntityOfPage: {
      '@id': canonicalUrl,
    },
    author: {
      '@type': 'Organization',
      '@id': 'https://www.negaresh-yar.ir/#organization',
      name: 'نگارش یار',
      url: 'https://www.negaresh-yar.ir',
    },
    publisher: {
      '@id': 'https://www.negaresh-yar.ir/#organization',
    },
  };

  const resolvedDatePublished = resolveIsoDate(data.datePublished);
  const resolvedDateModified = resolveIsoDate(data.dateModified || data.lastUpdated);

  if (resolvedDatePublished) {
    articleEntity.datePublished = resolvedDatePublished;
  }
  if (resolvedDateModified) {
    articleEntity.dateModified = resolvedDateModified;
  }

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
      name: data.h1Title,
      isPartOf: {
        '@id': 'https://www.negaresh-yar.ir/#website',
      },
      breadcrumb: {
        '@id': `${canonicalUrl}#breadcrumb`,
      },
    },
    articleEntity,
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
          name: 'پایگاه دانش حقوقی و اداری',
          item: 'https://www.negaresh-yar.ir/knowledge',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: data.h1Title,
          item: canonicalUrl,
        },
      ],
    },
  ];

  if (data.faqs && data.faqs.length > 0) {
    graphEntities.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      isPartOf: {
        '@id': canonicalUrl,
      },
      mainEntity: data.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q || faq.question || '',
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a || faq.answer || '',
        },
      })),
    });
  }

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': graphEntities,
  };

  // Prevent nested path concatenation bugs (e.g. /knowledge/how-to-buy-car/ثبت-نام...)
  const getSafeUrl = (href: string) => {
    if (!href.startsWith('/') && !href.startsWith('http') && !href.startsWith('#')) {
      return `/${href}`;
    }
    return href;
  };

  return (
    <main id="main-content" className="space-y-12 sm:space-y-16 py-6 sm:py-10 selection:bg-[#E5C158] selection:text-[#070B15]">
      {/* Inject Unified Entity Graph Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      {/* ---------------------------------------------------- */}
      {/* 1. HERO HEADER SECTION */}
      {/* ---------------------------------------------------- */}
      <section className="relative overflow-hidden pt-8 pb-12 md:pt-14 md:pb-16 border-b border-slate-800/80 bg-gradient-to-b from-[#0C1222] via-[#070B15] to-[#070B15] rounded-3xl">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[750px] h-[380px] bg-[radial-gradient(circle_at_center,rgba(229,193,88,0.15)_0%,transparent_70%)] pointer-events-none blur-3xl" />

        <Container className="relative z-10 text-center">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 inline-block">
            <ol className="flex items-center justify-center gap-2 text-xs text-slate-400 font-medium flex-wrap">
              <li>
                <Link href="/" className="hover:text-[#E5C158] transition-colors">
                  صفحه اصلی
                </Link>
              </li>
              <li className="text-slate-600">/</li>
              <li>
                <Link href="/knowledge" className="hover:text-[#E5C158] transition-colors">
                  پایگاه دانش حقوقی و اداری
                </Link>
              </li>
              <li className="text-slate-600">/</li>
              <li className="text-[#E5C158] font-semibold">{data.h1Title}</li>
            </ol>
          </nav>

          {/* Badge & Meta Chips */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E5C158]/10 border border-[#E5C158]/30 text-[#E5C158] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              {data.badge}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 bg-slate-900/80 px-3 py-1.5 rounded-full border border-slate-800">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {data.readTime}
            </span>
            {data.lastUpdated && data.lastUpdated.trim() !== '' && (
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 bg-slate-900/80 px-3 py-1.5 rounded-full border border-slate-800">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                بروزرسانی: {data.lastUpdated}
              </span>
            )}
          </div>

          {/* H1 Title */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-3xl md:text-5xl font-black text-white leading-tight md:leading-tight max-w-4xl mx-auto tracking-tight mb-6"
          >
            {data.h1Title}
          </motion.h1>

          {/* Hero Subtitle */}
          <p className="text-slate-100 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed md:leading-loose font-normal mb-8">
            {data.heroSubtitle}
          </p>

          {/* Trust Chips Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto text-right">
            {data.heroTrustChips.map((chip, i) => (
              <div
                key={i}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-100"
              >
                <CheckCircle2 className="w-4 h-4 text-[#E5C158] shrink-0" />
                <span className="line-clamp-1">{chip}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 2. MAIN CONTENT LAYOUT (2 COLUMNS ON DESKTOP) */}
      {/* ---------------------------------------------------- */}
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* RIGHT COLUMN (OR MAIN): ARTICLE BODY (8 COLS) */}
        <div className="lg:col-span-8 space-y-10 text-right">
          {/* OFFICIAL PORTAL ACCESS CARD (ورود به درگاه رسمی) */}
          {data.officialPortalSection && (
            <section
              id="official-portal-access"
              className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#070B15] via-[#0C1222] to-[#121A2E] border-2 border-emerald-500/40 shadow-2xl relative overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-5">
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                    <ExternalLink className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 inline-block mb-1.5">
                      درگاه حاکمیتی و رسمی کشور
                    </span>
                    <h2 className="text-xl md:text-2xl font-black text-white">
                      {data.officialPortalSection.title}
                    </h2>
                  </div>
                </div>

                <a
                  href={data.officialPortalSection.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all shadow-lg shadow-emerald-900/30 shrink-0 group"
                >
                  <span>ورود مستقیم به {data.officialPortalSection.officialName}</span>
                  <ExternalLink className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>

              <p className="text-slate-100 text-sm md:text-base leading-relaxed mb-4">
                {data.officialPortalSection.description}
              </p>

              {data.officialPortalSection.quickActions && data.officialPortalSection.quickActions.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-800/80">
                  <span className="text-xs text-slate-300 font-semibold ml-1">دسترسی سریع به بخش‌های راهنما:</span>
                  {data.officialPortalSection.quickActions.map((action, idx) => (
                    <a
                      key={idx}
                      href={action.href}
                      className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-[#E5C158] border border-slate-800 hover:border-[#E5C158]/40 transition-colors"
                    >
                      {action.label}
                    </a>
                  ))}
                </div>
              )}

              <div className="mt-4 p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 text-xs text-slate-100 flex items-start gap-2.5 leading-relaxed">
                <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{data.officialPortalSection.disclaimer}</span>
              </div>
            </section>
          )}

          {/* FEATURED IMAGE */}
          {data.featuredImage && (
            <div className="relative w-full rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900 mb-8">
              <Image
                src={data.featuredImage.url.replace(/^https?:\/\/(?:www\.)?negaresh-yar\.ir/, '')}
                alt={data.featuredImage.alt || data.h1Title}
                width={data.featuredImage.width || 1200}
                height={data.featuredImage.height || 675}
                className="w-full h-auto object-cover max-h-[460px]"
                priority
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          {/* A. QUICK FEATURED ANSWER BOX (SEO FEATURED SNIPPET) */}
          <section className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#0C1222] to-[#121A2E] border-2 border-[#E5C158]/40 shadow-xl shadow-[#E5C158]/5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-[#E5C158]" />
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-[#E5C158]/10 text-[#E5C158]">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="text-lg md:text-xl font-bold text-[#E5C158]">
                {data.quickAnswerTitle}
              </h2>
            </div>
            <div
              className="text-white [&_p]:text-white text-sm md:text-base leading-relaxed md:leading-loose mb-5 font-medium [&_a]:text-[#E5C158] [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-amber-300"
              dangerouslySetInnerHTML={{ __html: data.quickAnswerParagraph }}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-slate-800">
              {data.quickAnswerHighlights.map((hl, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-100">
                  <Check className="w-4 h-4 text-[#E5C158] shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </section>

          {/* B. MOBILE TABLE OF CONTENTS (COLLAPSIBLE) */}
          {data.tableOfContents && data.tableOfContents.length > 0 && (
            <div className="block lg:hidden bg-[#0D1424] border border-slate-800 rounded-2xl p-5 shadow-lg">
              <div className="flex items-center gap-2 mb-3 text-[#E5C158] font-bold text-sm">
                <ListOrdered className="w-4 h-4" />
                <span>فهرست مطالب مقاله</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-100">
                {data.tableOfContents?.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="hover:text-[#E5C158] transition-colors block py-1 border-b border-slate-800/60"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* CUSTOM GUIDE CONTENT */}
          {(data.customGuideContent || data.customComponent) && (
            <div className="my-8 p-4 sm:p-6 rounded-3xl bg-[#070B15] border border-slate-800 shadow-xl text-white [&_p]:text-slate-100">
              {data.customGuideContent || data.customComponent}
            </div>
          )}

          {/* C. ARTICLE DETAILED SECTIONS */}
          {data.sections && data.sections.length > 0 && (
            <>
              {data.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 p-6 md:p-8 rounded-2xl bg-[#0D1424] border border-slate-800 shadow-lg space-y-4"
                >
              <h2 className="text-xl md:text-2xl font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
                <span className="w-2 h-6 bg-[#E5C158] rounded-full inline-block" />
                {section.title}
              </h2>

              {section.content ? (
                <div className="text-white [&_p]:text-white [&_li]:text-white [&_h2]:text-white [&_h3]:text-white [&_h4]:text-white text-sm md:text-base leading-relaxed md:leading-loose">
                  {section.content}
                </div>
              ) : (
                <div className="space-y-4 text-white [&_p]:text-white [&_h2]:text-white [&_h3]:text-white [&_h4]:text-white text-sm md:text-base leading-relaxed md:leading-loose [&_a]:text-[#E5C158] [&_a]:underline [&_a]:underline-offset-4 [&_a]:font-semibold hover:[&_a]:text-amber-300 hover:[&_a]:decoration-amber-300 [&_a]:transition-colors [&_strong]:text-white [&_strong]:font-bold [&_ul]:list-disc [&_ul]:pr-5 [&_ul]:space-y-1.5 [&_ol]:list-decimal [&_ol]:pr-5 [&_ol]:space-y-1.5 [&_li]:text-white [&_blockquote]:border-r-4 [&_blockquote]:border-[#E5C158] [&_blockquote]:pr-4 [&_blockquote]:py-1 [&_blockquote]:italic [&_blockquote]:text-slate-100 [&_blockquote]:bg-slate-900 [&_blockquote]:rounded-l-lg [&_table]:w-full [&_table]:border-collapse [&_th]:border [&_th]:border-slate-700 [&_th]:p-2.5 [&_th]:bg-slate-800 [&_th]:text-white [&_td]:border [&_td]:border-slate-800 [&_td]:p-2.5 [&_td]:text-white">
                  {section.paragraphs?.map((p, idx) => (
                    <div
                      key={idx}
                      dangerouslySetInnerHTML={{ __html: p }}
                    />
                  ))}
                </div>
              )}

              {section.bulletPoints && section.bulletPoints.length > 0 && (
                <ul className="space-y-2.5 pt-2 pr-2">
                  {section.bulletPoints.map((bp, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-white">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E5C158] shrink-0 mt-2" />
                      <span>{bp}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.calloutBox && (
                <div
                  className={`p-4 md:p-5 rounded-xl border text-xs md:text-sm my-4 ${
                    section.calloutBox.type === 'warning'
                      ? 'bg-amber-950 border-amber-500/50 text-amber-100'
                      : section.calloutBox.type === 'law'
                      ? 'bg-emerald-950 border-emerald-500/50 text-emerald-100'
                      : 'bg-blue-950 border-blue-500/50 text-blue-100'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold mb-1.5 text-sm text-white">
                    {section.calloutBox.type === 'warning' ? (
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                    ) : (
                      <FileCheck2 className="w-4 h-4 text-emerald-400" />
                    )}
                    <span>{section.calloutBox.title}</span>
                  </div>
                  <p className="leading-relaxed text-white text-xs md:text-sm">{section.calloutBox.text}</p>
                </div>
              )}
            </section>
          ))}
          </>
          )}

          {/* D. REAL-WORLD CASE EXAMPLES */}
          {data.examplesList && data.examplesList.length > 0 && (
            <section className="p-6 md:p-8 rounded-2xl bg-[#0D1424] border border-slate-800 shadow-lg space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <FileText className="w-5 h-5" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-white">
                  {data.examplesTitle || 'نمونه پرونده‌ها و تجربیات واقعی'}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {data.examplesList.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-[#070B15] border border-slate-800 space-y-2.5"
                  >
                    <h3 className="font-bold text-base text-[#E5C158] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#E5C158]" />
                      {item.scenarioTitle}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-100 leading-relaxed">
                      <strong className="text-white">شرح نمونه: </strong>
                      {item.description}
                    </p>
                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800/80 text-xs text-emerald-300 font-medium">
                      <strong>نکته مهم: </strong>
                      {item.legalOutcome}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* E. COMMON MISTAKES & TRAPS */}
          {data.commonMistakesList && data.commonMistakesList.length > 0 && (
            <section className="p-6 md:p-8 rounded-2xl bg-[#1A0B12] border border-rose-900/50 shadow-lg space-y-6">
              <div className="flex items-center gap-3 border-b border-rose-900/40 pb-4">
                <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-white">
                    {data.commonMistakesTitle || 'اشتباهات رایج'}
                  </h2>
                  {data.commonMistakesSubtitle && (
                    <p className="text-xs text-rose-200">{data.commonMistakesSubtitle}</p>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                {data.commonMistakesList.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#070B15] border border-rose-900/30 space-y-2"
                  >
                    <div className="text-sm font-bold text-rose-300 flex items-start gap-2">
                      <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 mt-1.5" />
                      <span>خطا: {item.mistake}</span>
                    </div>
                    <p className="text-xs text-slate-100 pr-4">
                      <span className="text-rose-400 font-semibold">ریسک قانونی: </span>
                      {item.risk}
                    </p>
                    <p className="text-xs text-emerald-300 pr-4 font-medium">
                      <span className="text-emerald-400 font-semibold">اقدام صحیح: </span>
                      {item.correctAction}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* F. STATUTORY & LEGAL NOTES */}
          {data.legalNotesList && data.legalNotesList.length > 0 && (
            <section className="p-6 md:p-8 rounded-2xl bg-[#0D1424] border border-slate-800 shadow-lg space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
                <ShieldCheck className="w-5 h-5 text-[#E5C158]" />
                {data.legalNotesTitle || 'مستندات قانونی و مواد مصوب'}
              </h2>
              <ul className="space-y-2.5 text-xs md:text-sm text-white">
                {data.legalNotesList.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5C158] shrink-0 mt-2" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {data.slug === 'lawyer-in-gisha-tehran-courts-guide' && (
            <CourthouseMapSection heading="مراجع قضایی غرب و مرکز تهران روی نقشه" />
          )}

          {/* G. FREQUENTLY ASKED QUESTIONS (FAQ ACCORDION) */}
          {data.faqs && data.faqs.length > 0 && (
            <section className="p-6 md:p-8 rounded-2xl bg-[#0D1424] border border-slate-800 shadow-lg space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                <div className="p-2 rounded-lg bg-[#E5C158]/10 text-[#E5C158]">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-white">
                  {data.faqTitle || 'سوالات متداول'}
                </h2>
              </div>

              <div className="space-y-3">
                {data.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  const questionText = faq.q || faq.question || '';
                  const answerText = faq.a || faq.answer || '';
                  return (
                    <div
                      key={idx}
                      className="border border-slate-800 rounded-xl overflow-hidden bg-[#070B15] transition-colors"
                    >
                      <button
                        id={`faq-trigger-${idx}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${idx}`}
                        onClick={() => toggleFaq(idx)}
                        className="w-full text-right p-4 font-bold text-sm md:text-base text-white flex items-center justify-between gap-4 hover:text-[#E5C158] transition-colors"
                      >
                        <span>{questionText}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#E5C158] transition-transform duration-200 shrink-0 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      <div
                        id={`faq-panel-${idx}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${idx}`}
                        inert={!isOpen}
                        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-in-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden min-h-0">
                          <div className="px-4 pb-4 pt-2 text-xs md:text-sm text-white [&_p]:text-white leading-relaxed border-t border-slate-800/60">
                            {answerText}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* H. INTERNAL LINKS TO SERVICES & SAMPLES */}
          {((data.relatedServices && data.relatedServices.length > 0) || (data.relatedSamples && data.relatedSamples.length > 0)) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Related Services */}
              {data.relatedServices && data.relatedServices.length > 0 && (
                <div className="p-6 rounded-2xl bg-[#0D1424] border border-slate-800 shadow-lg space-y-4">
                  <h3 className="font-bold text-base text-white flex items-center gap-2 border-b border-slate-800 pb-3">
                    <Send className="w-4 h-4 text-[#E5C158]" />
                    خدمات تخصصی مرتبط نگارش یار
                  </h3>
                  <div className="space-y-3">
                    {data.relatedServices.map((srv, idx) => (
                      <Link
                        key={idx}
                        href={getSafeUrl(srv.href)}
                        className="group block p-3.5 rounded-xl bg-[#070B15] border border-slate-800 hover:border-[#E5C158]/50 transition-all"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-bold text-sm text-white group-hover:text-[#E5C158] transition-colors">
                            {srv.title}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#E5C158]/10 text-[#E5C158]">
                            {srv.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-200">{srv.desc}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Samples */}
              {data.relatedSamples && data.relatedSamples.length > 0 && (
                <div className="p-6 rounded-2xl bg-[#0D1424] border border-slate-800 shadow-lg space-y-4">
                  <h3 className="font-bold text-base text-white flex items-center gap-2 border-b border-slate-800 pb-3">
                    <FileText className="w-4 h-4 text-[#E5C158]" />
                    نمونه اسناد رسمی مرتبط
                  </h3>
                  <div className="space-y-3">
                    {data.relatedSamples.map((smp, idx) => (
                      <Link
                        key={idx}
                        href={getSafeUrl(smp.href)}
                        className="group block p-3.5 rounded-xl bg-[#070B15] border border-slate-800 hover:border-[#E5C158]/50 transition-all"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-bold text-sm text-white group-hover:text-[#E5C158] transition-colors">
                            {smp.title}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400">
                            {smp.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-200">{smp.desc}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* I. AUTHOR / EXPERT REVIEW BOX */}
          <div className="p-6 rounded-2xl bg-[#0D1424] border border-slate-800 shadow-lg flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158] shrink-0">
              <UserCheck className="w-6 h-6" />
            </div>
            <div className="text-xs md:text-sm text-slate-100 space-y-1">
              <div className="font-bold text-white flex items-center gap-2">
                <span>محتوای آموزشی نگارش یار</span>
                <Award className="w-4 h-4 text-[#E5C158]" />
              </div>
              <p className="text-slate-200">
                این محتوا برای آشنایی با مسیرهای اداری و قضایی تهیه شده است و جایگزین بررسی راهنمای رسمی مرجع مربوط یا دریافت مشاوره تخصصی در موضوعات پیچیده نیست.
              </p>
            </div>
          </div>

          {/* GOOGLE PREFERRED SOURCE CTA */}
          <PreferredSourceCTA variant="article" />
        </div>

        {/* LEFT COLUMN: STICKY SIDEBAR (4 COLS) */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 text-right">
          {/* 1. STICKY TABLE OF CONTENTS (DESKTOP) */}
          {data.tableOfContents && data.tableOfContents.length > 0 && (
            <div className="hidden lg:block p-6 rounded-2xl bg-[#0D1424] border border-slate-800 shadow-lg">
              <div className="flex items-center gap-2 mb-4 text-[#E5C158] font-bold text-base border-b border-slate-800 pb-3">
                <ListOrdered className="w-5 h-5" />
                <span>فهرست مطالب مقاله</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-100">
                {data.tableOfContents?.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="hover:text-[#E5C158] transition-colors block py-1 border-b border-slate-800/50 hover:pr-1"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Share link button */}
              <button
                onClick={handleShare}
                className="mt-5 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>لینک مقاله کپی شد</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-[#E5C158]" />
                    <span>اشتراک‌گذاری مقاله</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* 2. SIDEBAR ORDER CTA WIDGET */}
          <div className="p-6 rounded-2xl bg-gradient-to-b from-[#121A2E] to-[#070B15] border-2 border-[#E5C158]/50 shadow-xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5C158]/10 text-[#E5C158] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>خدمت اختصاصی</span>
            </div>
            <h3 className="text-lg font-bold text-white leading-snug">
              نیاز به نگارش تخصصی توسط وکیل دارید؟
            </h3>
            <p className="text-xs text-slate-100 leading-relaxed">
              تیم تخصصی نگارش یار با استناد به مواد قانونی و رویه قضایی، سند قضایی یا اداری شما را تنظیم می‌کند.
            </p>
            <Link
              href={getSafeUrl(data.ctaPrimaryHref || '/request')}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#E5C158] to-[#C59B27] text-[#070B15] font-black text-xs md:text-sm shadow-lg shadow-[#E5C158]/20 hover:brightness-110 transition-all"
            >
              <span>ثبت آنلاین سفارش</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          {/* 2.5. LAWYER REFERRAL CONTEXTUAL CARD */}
          <div className="p-5 rounded-2xl bg-[#0D1424] border border-blue-500/30 shadow-lg space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold">
              <Scale className="w-3.5 h-3.5" />
              <span>پوشش سراسری دادرسی</span>
            </div>
            <h3 className="text-sm font-bold text-white leading-snug">
              نیاز به وکیل منصف برای پیگیری پرونده دارید؟
            </h3>
            <p className="text-xs text-slate-100 leading-relaxed">
              اگر ترجیح می‌دهید پیگیری پرونده توسط وکیل پایه یک دادگستری با دستمزد عادلانه و شفاف انجام شود، نگارش یار شما را به وکلای منصف متصل می‌کند.
            </p>
            <Link
              id="knowledge-sidebar-lawyer-referral-btn"
              href="/lawyer-referral?utm_source=knowledge_base&utm_medium=sidebar_card&utm_campaign=fair_lawyers"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors"
            >
              <span>معرفی وکیل منصف در ۳۱ استان</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 3. RELATED ARTICLES SIDEBAR */}
          {data.relatedArticles && data.relatedArticles.length > 0 && (
            <div className="p-6 rounded-2xl bg-[#0D1424] border border-slate-800 shadow-lg space-y-4">
              <h3 className="font-bold text-sm text-white border-b border-slate-800 pb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#E5C158]" />
                مقالات مرتبط پایگاه دانش
              </h3>
              <div className="space-y-3 text-xs">
                {data.relatedArticles.map((art, idx) => (
                  <Link
                    key={idx}
                    href={getSafeUrl(art.href)}
                    className="block p-3 rounded-xl bg-[#070B15] border border-slate-800/80 hover:border-[#E5C158]/40 transition-colors"
                  >
                    <div className="font-bold text-white hover:text-[#E5C158] transition-colors mb-1">
                      {art.title}
                    </div>
                    <p className="text-slate-200 text-[11px] line-clamp-1">{art.desc}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* ---------------------------------------------------- */}
        {/* 2.5. THREE-SERVICE DISCOVERY (WRITING, FAIR LAWYER, ONLINE CAFE) */}
        {/* ---------------------------------------------------- */}
        <div className="lg:col-span-12 mt-6">
          <ThreeServiceDiscovery currentService="knowledge" contextTitle={data.h1Title} />
        </div>
      </Container>

      {contextualNoticeLink && (
        <Container className="mt-8 max-w-5xl">
          <section
            className="rounded-2xl border border-[#E5C158]/25 bg-[#0D1424] p-5 md:p-6"
            aria-labelledby="related-e-notification-title"
          >
            <div className="mb-3 flex items-center gap-2 text-[#E5C158]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span className="text-xs font-bold">راهنمای تکمیلی</span>
            </div>
            <h2 id="related-e-notification-title" className="text-base font-bold leading-relaxed text-white md:text-lg">
              {contextualNoticeLink.heading}
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-200">
              {contextualNoticeLink.description}
            </p>
            <Link
              href="/knowledge/what-is-e-notification"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#E5C158] transition-colors hover:text-white"
            >
              <span>{contextualNoticeLink.anchor}</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>
        </Container>
      )}

      {/* ---------------------------------------------------- */}
      {/* 3. GOLDEN CTA BANNER AT BOTTOM */}
      {/* ---------------------------------------------------- */}
      {data.ctaTitle && (
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#121A2E] via-[#0C1222] to-[#121A2E] border-2 border-[#E5C158]/50 p-8 md:p-12 text-center shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#E5C158]/10 rounded-full blur-3xl pointer-events-none" />
          <Container className="relative z-10 max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E5C158]/10 border border-[#E5C158]/30 text-[#E5C158] text-xs font-bold">
              <Sparkles className="w-4 h-4" />
              <span>تنظیم تخصصی اوراق قضایی و اداری</span>
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-tight">
              {data.ctaTitle}
            </h2>
            {data.ctaDescription && (
              <p className="text-slate-100 text-sm md:text-base leading-relaxed">
                {data.ctaDescription}
              </p>
            )}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href={getSafeUrl(data.ctaPrimaryHref || '/request')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#E5C158] to-[#C59B27] text-[#070B15] font-black text-sm md:text-base shadow-xl shadow-[#E5C158]/20 hover:brightness-110 transition-all"
              >
                <span>{data.ctaPrimaryBtnText || 'ثبت آنلاین درخواست'}</span>
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <Link
                href="/knowledge"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 text-slate-200 font-bold text-sm md:text-base transition-colors"
              >
                <span>بازگشت به پایگاه دانش</span>
              </Link>
            </div>
          </Container>
        </section>
      )}
    </main>
  );
}
