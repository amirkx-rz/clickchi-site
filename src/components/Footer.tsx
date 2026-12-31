import { useState } from 'react';
import { Check, Copy, Instagram } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteContent';
import { formatCopiedLabel } from '../utils/siteHelpers';
import { BrandLogo } from './BrandLogo';
import { Reveal } from './Reveal';

export function Footer() {
  const [copiedTarget, setCopiedTarget] = useState<'instagram' | 'domain' | null>(null);

  const handleCopy = async (text: string, target: 'instagram' | 'domain') => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const input = document.createElement('textarea');
        input.value = text;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopiedTarget(target);
      window.setTimeout(() => {
        setCopiedTarget((current) => (current === target ? null : current));
      }, 2200);
    } catch {
      // Clipboard blocked in restricted browser contexts; ignore silently
    }
  };

  return (
    <footer className="mt-8 border-t border-white/[0.1]">
      {/* Final conversion band */}
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <div className="glass-card-highlight flex flex-col items-start justify-between gap-8 rounded-3xl p-8 sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-[#8BD450]">
                آماده شروع همکاری هستید؟
              </p>
              <h2
                className="mt-2.5 text-2xl font-black leading-snug text-white sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                همین امروز برای مشاوره رایگان در اینستاگرام پیام بدهید
              </h2>
              <p className="mt-3 text-sm leading-[1.85] text-[#D0D8EB]">
                نیاز کسب‌وکارتان را کوتاه توضیح بدهید تا بهترین پیشنهاد طراحی یا
                اتوماسیون را با زمان‌بندی مشخص برایتان بفرستیم.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#8BD450] px-6 py-3 text-sm font-extrabold text-[#0E132B] transition-all duration-150 hover:bg-[#9BE064] hover:shadow-[0_12px_32px_-8px_rgba(139,212,80,0.58)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>
                  پیام به{' '}
                  <span dir="ltr" className="inline-block font-mono text-xs sm:text-sm">
                    {BRAND.instagramHandle}
                  </span>
                </span>
              </a>

              <button
                type="button"
                onClick={() => handleCopy(BRAND.instagramHandle, 'instagram')}
                className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#8BD450]/60 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450]"
              >
                {copiedTarget === 'instagram' ? (
                  <Check className="h-4 w-4 text-[#8BD450]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {formatCopiedLabel(copiedTarget === 'instagram', 'کپی آیدی')}
                </span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Quiet footer info with inline SVG logo */}
        <div className="mt-14 flex flex-col gap-8 border-t border-white/[0.1] pt-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3.5">
            <BrandLogo size={42} />
            <div>
              <p className="flex flex-wrap items-center gap-2 text-lg font-extrabold text-white">
                <span>{BRAND.faName}</span>
                <span className="font-normal text-white/30" aria-hidden="true">
                  |
                </span>
                <span className="font-mono text-sm font-medium text-[#C7D0E6]" dir="ltr">
                  {BRAND.enName}
                </span>
              </p>
              <p className="mt-1 text-xs text-[#9AA8C7]">
                استودیو خدمات دیجیتال برای کسب‌وکارها · {BRAND.city}
              </p>
            </div>
          </div>

          <nav
            aria-label="لینک‌های فوتر"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#C7D0E6]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap transition-colors hover:text-[#8BD450]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#D0D8EB]">
            <button
              type="button"
              onClick={() => handleCopy(BRAND.domain, 'domain')}
              className="inline-flex min-h-[36px] items-center gap-1.5 font-mono transition-colors hover:text-[#8BD450] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450]"
              dir="ltr"
              title="کپی دامنه"
            >
              <span>{BRAND.domain}</span>
              {copiedTarget === 'domain' && (
                <Check className="h-3.5 w-3.5 text-[#8BD450]" aria-hidden="true" />
              )}
            </button>
            <span className="text-white/25" aria-hidden="true">
              ·
            </span>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono font-medium text-[#8BD450] transition-colors hover:text-[#9BE064]"
              dir="ltr"
            >
              {BRAND.instagramHandle}
            </a>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-[#9AA8C7] md:text-right">
          © ۱۴۰۴ {BRAND.faName} ({BRAND.enName}) — تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
