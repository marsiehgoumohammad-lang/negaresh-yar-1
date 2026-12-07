import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/container';
import {
  FileText,
  AlertCircle,
  Sparkles,
  ArrowLeft,
  Compass,
  FileCheck,
} from 'lucide-react';

export function LeaderOfficeLetterGuideSection() {
  return (
    <section className="relative space-y-12">
      <Container>
        {/* Header Badge & Title */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5C158]/10 border border-[#E5C158]/30 text-[#E5C158] text-xs font-bold">
            <Sparkles className="w-4 h-4" />
            <span>راهنمای تنظیم نامه به دفتر رهبری و استفاده از مسیر رسمی ارسال</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            راهنمای تنظیم نامه به دفتر رهبری برای درخواست های شخصی و پرونده های اقتصادی
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            از انتخاب موضوع در صفحه نامه الکترونیکی تا تنظیم درخواست مستند برای مسائل شخصی، شرکتی، تولیدی و تجاری.
          </p>
        </div>

        {/* Section 1: Nature and Role of Leader's Office Correspondence */}
        <div id="what-is-leader-letter" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۱. نامه به دفتر رهبری چه کاربردی دارد و چه موضوعاتی را می توان مطرح کرد؟
            </h3>
          </div>

          <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed text-justify">
            <p>
              در وبگاه رسمی دفتر رهبری، صفحه ای با عنوان <strong>«نامه الکترونیکی»</strong> در دسترس است. در بخش «مردمی» این صفحه، گزینه هایی مانند «درخواست ها و سایر موارد» و «ارائه طرح، خبر، پیشنهاد یا انتقاد» نمایش داده می شود. این اطلاعات، مسیرهای قابل مشاهده برای ثبت موضوع را نشان می دهد؛ اما به تنهایی درباره فرایند داخلی بررسی یا نتیجه هر درخواست چیزی را تضمین نمی کند.
            </p>
            <p>
              در متن نامه، مسئله را کوتاه و مستند شرح دهید، اقدامات و مکاتبات قبلی را به ترتیب تاریخ بیاورید و خواسته ای روشن مطرح کنید. برای مدیران شرکت ها و واحدهای تولیدی، کارآفرینان، صادرکنندگان، واردکنندگان و فعالان مجاز ارزی، ذکر نام مجموعه، شماره پرونده، مرجع پاسخ دهنده و اثر مستند مشکل بر فعالیت اقتصادی اهمیت ویژه دارد.
            </p>
            <div className="p-4 rounded-xl bg-[#070B15] border border-amber-500/20 text-amber-200 text-xs sm:text-sm leading-relaxed">
              <strong>درخواست عفو یا تخفیف مجازات:</strong> این درخواست باید با توجه به مقررات و تشریفات مربوط، وضعیت پرونده و مدارک رسمی تنظیم شود. ارسال نامه به دفتر رهبری به تنهایی رأی قضایی را نقض نمی کند و جایگزین اعتراض، تجدیدنظر یا سایر راه های قانونی نیست.
            </div>
          </div>
        </div>

        {/* Section 2: Channels of Submission */}
        <div id="submission-channels" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <FileCheck className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۲. مسیر رسمی ثبت نامه و نکات مهم هنگام ارسال
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158] flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#E5C158]/20 flex items-center justify-center text-xs">۱</span>
                <span>صفحه رسمی نامه الکترونیکی</span>
              </h4>
              <p className="text-slate-400 leading-relaxed">
                در نشانی <a href="https://www.leader.ir/fa/letter" target="_blank" rel="noopener noreferrer">leader.ir/fa/letter</a> وارد صفحه «نامه الکترونیکی» شوید. در بخش «مردمی»، موضوع متناسب با درخواست را انتخاب کنید و راهنمای همان فرم را بخوانید.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158] flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#E5C158]/20 flex items-center justify-center text-xs">۲</span>
                <span>انتخاب دسته متناسب با موضوع</span>
              </h4>
              <p className="text-slate-400 leading-relaxed">
                در بخش «مردمی» گزینه هایی مانند «درخواست ها و سایر موارد» یا «ارائه طرح، خبر، پیشنهاد یا انتقاد» دیده می شود. عنوان ها و فیلدهای فرم ممکن است تغییر کنند؛ انتخاب نهایی را بر اساس گزینه های فعال همان صفحه انجام دهید.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158] flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#E5C158]/20 flex items-center justify-center text-xs">۳</span>
                <span>نگهداری رسید ثبت، در صورت ارائه</span>
              </h4>
              <p className="text-slate-400 leading-relaxed">
                پس از ثبت، هر رسید، پیام تایید یا شماره ای را که خود سامانه نمایش می دهد نگهداری کنید. وجود کد رهگیری، زمان پاسخ یا امکان پیگیری را پیش از مشاهده درگاه، قطعی فرض نکنید.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Essential Requirements & Respectful Tone */}
        <div id="required-tone-and-data" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۳. مدارک لازم برای نامه های شخصی، شرکتی و اقتصادی
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300">
            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158]">مشخصات شرکت و نماینده مجاز</h4>
              <p className="text-slate-400 leading-relaxed">
                نام ثبتی شرکت، شناسه ملی، شماره ثبت، سمت امضاکننده و مدرک اختیار او را درج کنید. اطلاعات باید با اسناد ثبتی و آخرین تغییرات مطابقت داشته باشد.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158]">مدارک تسهیلات و مشکل تولید</h4>
              <p className="text-slate-400 leading-relaxed">
                نوع و مبلغ تسهیلات، نام بانک یا مرجع بررسی کننده، تاریخ و شماره درخواست، پاسخ های دریافتی و اثر مستند توقف بر تولید یا اشتغال را توضیح دهید.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158]">مستندات صادرات، واردات و امور ارزی</h4>
              <p className="text-slate-400 leading-relaxed">
                حسب موضوع، ثبت سفارش، اظهارنامه یا پرونده گمرکی، اسناد حمل، مکاتبات بانکی یا ارزی، مجوز فعالیت و پاسخ رسمی مرجع مسئول را ضمیمه کنید.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-slate-800 space-y-2">
              <h4 className="font-bold text-[#E5C158]">مدارک درخواست های شخصی و قضایی</h4>
              <p className="text-slate-400 leading-relaxed">
                مدارک هویتی، پزشکی، معیشتی یا قضایی مرتبط را فقط به میزان لازم ارائه کنید. اطلاعات بانکی محرمانه، رمزها و اطلاعات ورود را ارسال نکنید.
              </p>
            </div>
          </div>
        </div>

        {/* Section 4: Common Mistakes */}
        <div id="common-mistakes-leader" className="bg-[#0D1424] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5C158]/10 border border-[#E5C158]/30 flex items-center justify-center text-[#E5C158]">
              <AlertCircle className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              ۴. اشتباهات رایج در نامه های شخصی و اقتصادی
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
            <div className="p-4 rounded-2xl bg-[#070B15] border border-red-500/20 space-y-2">
              <h4 className="font-bold text-red-400">۱. شرح مبهم و بدون شماره پرونده</h4>
              <p className="text-slate-400 leading-relaxed">
                وقتی نام مرجع، شماره پرونده، تاریخ مراجعه یا پاسخ رسمی مشخص نباشد، تشخیص موضوع و سوابق آن دشوار می شود.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-amber-500/20 space-y-2">
              <h4 className="font-bold text-amber-400">۲. ادغام چند موضوع مستقل در یک نامه</h4>
              <p className="text-slate-400 leading-relaxed">
                ترکیب اختلاف بانکی، گمرکی، ارزی و مجوزی در یک شرح پراکنده، خواسته اصلی را مبهم می کند. هر مسئله مستقل را جداگانه و با مدارک خودش توضیح دهید.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#070B15] border border-blue-500/20 space-y-2">
              <h4 className="font-bold text-sky-400">۳. انتظار نتیجه تضمینی یا ارجاع قطعی</h4>
              <p className="text-slate-400 leading-relaxed">
                نامه نگاری، پرداخت وام، تخصیص ارز، صدور مجوز، بخشودگی بدهی یا تغییر رأی را تضمین نمی کند. مسیر اعتراض و پیگیری نزد مرجع قانونی و تخصصی را نیز در مهلت مقرر دنبال کنید.
              </p>
            </div>
          </div>
        </div>

        {/* Section 5: Conversion Modules (3-Tier Funnel) */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0C1222] via-[#0F172A] to-[#0C1222] border border-[#E5C158]/30 space-y-4">
          <div className="flex items-center gap-2 text-[#E5C158] font-bold text-sm">
            <Sparkles className="w-5 h-5" />
            <span>از مطالعه نمونه رایگان تا تنظیم اختصاصی نامه</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
            <div className="p-4 rounded-xl bg-[#070B15] border border-slate-800 space-y-2 flex flex-col justify-between">
              <div className="space-y-1">
                <h4 className="font-bold text-white">۱. آموزش نگارش رسمی</h4>
                <p className="text-slate-400 leading-relaxed">
                  یادگیری ساختار نامه رسمی، تفکیک شرح ماجرا از خواسته و تنظیم متن روشن و مستند.
                </p>
              </div>
              <Link
                href="/knowledge/how-to-write-administrative-letter"
                className="inline-flex items-center gap-1 text-[#E5C158] font-bold hover:underline pt-2 text-xs"
              >
                <span>راهنمای اصول نامه نگاری</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-4 rounded-xl bg-[#070B15] border border-slate-800 space-y-2 flex flex-col justify-between">
              <div className="space-y-1">
                <h4 className="font-bold text-white">۲. نمونه عریضه و الگوها</h4>
                <p className="text-slate-400 leading-relaxed">
                  مشاهده نمونه های شخصی و تجاری برای شناخت ساختار درخواست، مدارک لازم و شیوه نگارش متناسب با موضوع.
                </p>
              </div>
              <div className="space-y-1 pt-2">
                <Link
                  href="/samples/leader-office-letter"
                  className="inline-flex items-center gap-1 text-[#E5C158] font-bold hover:underline text-xs block"
                >
                  <span>نمونه نامه به دفتر رهبری</span>
                  <ArrowLeft className="w-3.5 h-3.5 inline" />
                </Link>
                <Link
                  href="/samples/administrative-letters"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-white text-xs block"
                >
                  <span>بانک جامع نمونه نامه ها</span>
                  <ArrowLeft className="w-3.5 h-3.5 inline" />
                </Link>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#070B15] border border-[#E5C158]/40 space-y-2 flex flex-col justify-between">
              <div className="space-y-1">
                <h4 className="font-bold text-[#E5C158]">۳. تنظیم تخصصی عریضه</h4>
                <p className="text-slate-400 leading-relaxed">
                  بررسی مدارک و مکاتبات، مرتب سازی خط زمانی پرونده، مشخص کردن خواسته و تنظیم نامه اختصاصی برای اشخاص، شرکت ها و فعالان اقتصادی؛ همراه با تحویل فایل Word و PDF برای بازبینی.
                </p>
              </div>
              <Link
                href="/request?service=leader-office-letter"
                className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-[#E5C158] text-[#070B15] font-black hover:bg-[#d4b045] transition-colors text-xs"
              >
                <span>سفارش تنظیم اختصاصی نامه به دفتر رهبری</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
