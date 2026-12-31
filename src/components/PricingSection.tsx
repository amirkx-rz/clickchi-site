import { Check, Instagram } from 'lucide-react';
import { BRAND, PRICING_TIERS } from '../data/siteContent';
import { Reveal } from './Reveal';

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal>
        <div className="flex flex-col gap-4 border-b border-white/[0.12] pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#8BD450]">بسته‌ها و تعرفه</p>
            <h2
              className="mt-2.5 text-3xl font-extrabold leading-[1.28] tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
              style={{ textWrap: 'balance' }}
            >
              متناسب با اندازه و نیاز کسب‌وکار شما
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-8 text-[#C7D0E6]">
            برآورد نهایی پس از بررسی دقیق امکانات مورد نیاز در مشاوره اولیه
            اعلام می‌شود تا فقط بابت آنچه نیاز دارید هزینه کنید.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {PRICING_TIERS.map((tier, idx) => (
          <Reveal key={tier.id} delayMs={idx * 70} className="flex">
            <article
              className={`flex w-full flex-col justify-between rounded-2xl p-6 hover:-translate-y-0.5 sm:p-8 ${
                tier.highlighted ? 'glass-card-highlight' : 'glass-card'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-2xl font-extrabold text-white">{tier.name}</h3>
                  {tier.highlighted && (
                    <span className="text-xs font-bold text-[#8BD450]">
                      پیشنهاد استودیو
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-7 text-[#C7D0E6]">
                  {tier.tagline}
                </p>

                <div className="mt-6 border-y border-white/[0.12] py-5">
                  <p className="text-2xl font-extrabold text-white">
                    {tier.priceLabel}
                  </p>
                  <p className="mt-1 text-xs text-[#9AA8C7]">
                    اعلام هزینه شفاف بر اساس جزئیات پروژه
                  </p>
                </div>

                <ul className="mt-6 space-y-3.5 text-sm leading-7 text-[#D0D8EB]">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        className="mt-1.5 h-4 w-4 shrink-0 text-[#8BD450]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450] ${
                    tier.highlighted
                      ? 'bg-[#8BD450] font-extrabold text-[#0E132B] hover:bg-[#9BE064] hover:shadow-[0_10px_28px_-6px_rgba(139,212,80,0.55)]'
                      : 'border border-white/20 bg-white/[0.04] font-semibold text-white hover:border-[#8BD450]/65 hover:bg-white/[0.08]'
                  }`}
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>{tier.ctaLabel}</span>
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
