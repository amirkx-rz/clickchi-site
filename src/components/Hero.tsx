import { ArrowLeft, Instagram } from 'lucide-react';
import { BRAND } from '../data/siteContent';
import { HeroMotif } from './HeroMotif';

export function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8 lg:pb-28 lg:pt-16"
    >
      <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Text column with stronger Persian typography hierarchy */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="mb-5 flex flex-wrap items-center gap-2 text-sm font-semibold text-[#8BD450]">
            <span>استودیو خدمات دیجیتال در {BRAND.city}</span>
            <span className="text-white/30" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-xs font-medium text-[#C7D0E6]" dir="ltr">
              {BRAND.enName}
            </span>
          </p>

          <h1
            className="text-[2.55rem] font-black leading-[1.16] tracking-[-0.025em] text-white sm:text-5xl lg:text-[4rem]"
            style={{ textWrap: 'balance' }}
          >
            کسب‌وکارت رو{' '}
            <span className="text-[#8BD450]">آنلاین</span> کن
          </h1>

          <p className="mt-6 max-w-xl text-base leading-[1.88] text-[#D0D8EB] sm:text-lg sm:leading-[1.9]">
            از طراحی سایت کسب‌وکار، منوی QR کافه و رستوران و کاتالوگ آنلاین تا
            ابزارهای اتوماسیون، چت‌بات هوش مصنوعی، پاورپوینت حرفه‌ای و ترجمه با
            ویرایش انسانی؛ همه یکجا برای رشد واقعی کسب‌وکارهای تهران.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#8BD450] px-6 py-3 text-sm font-extrabold text-[#0E132B] transition-all duration-200 hover:bg-[#9BE064] hover:shadow-[0_12px_34px_-8px_rgba(139,212,80,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141B3D]"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>سفارش در اینستاگرام</span>
            </a>

            <a
              href="#portfolio"
              className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-[#8BD450]/65 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450]"
            >
              <span>دیدن نمونه‌کار</span>
              <ArrowLeft className="h-4 w-4 text-[#8BD450]" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/[0.12] pt-6 text-xs text-[#9AA8C7] sm:text-sm">
            <span>تحویل سریع و موبایل‌محور</span>
            <span className="text-white/25" aria-hidden="true">
              ·
            </span>
            <span>پشتیبانی مستقیم پس از انتشار</span>
            <span className="hidden text-white/25 sm:inline" aria-hidden="true">
              ·
            </span>
            <span
              className="w-full text-right font-mono text-[#D0D8EB] sm:w-auto sm:text-left"
              dir="ltr"
            >
              {BRAND.domain}
            </span>
          </div>
        </div>

        {/* Striking animated cursor/braces motif focal anchor */}
        <div className="lg:col-span-6">
          <HeroMotif />
        </div>
      </div>
    </section>
  );
}
