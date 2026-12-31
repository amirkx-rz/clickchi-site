import {
  Bot,
  FileText,
  Globe,
  QrCode,
  ShoppingBag,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { SERVICES, type ServiceIconKey } from '../data/siteContent';
import { Reveal } from './Reveal';

const ICON_MAP: Record<ServiceIconKey, LucideIcon> = {
  globe: Globe,
  qr: QrCode,
  bag: ShoppingBag,
  workflow: Workflow,
  bot: Bot,
  fileText: FileText,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal>
        <div className="flex flex-col gap-4 border-b border-white/[0.12] pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#8BD450]">خدمات استودیو</p>
            <h2
              className="mt-2.5 text-3xl font-extrabold leading-[1.28] tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
              style={{ textWrap: 'balance' }}
            >
              هرچه برای حضور حرفه‌ای در فضای آنلاین نیاز دارید
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-8 text-[#C7D0E6]">
            از یک منوی QR سریع روی میز کافه تا راه‌اندازی کامل سایت، اتوماسیون
            فروش و آماده‌سازی اسناد و ترجمه.
          </p>
        </div>
      </Reveal>

      {/* Alternating asymmetric bento grid with lime-glow glass cards */}
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
        {SERVICES.map((service, idx) => {
          const Icon = ICON_MAP[service.icon];
          const spanSchedule = [
            'lg:col-span-7',
            'lg:col-span-5',
            'lg:col-span-5',
            'lg:col-span-7',
            'lg:col-span-6',
            'lg:col-span-6',
          ];
          const colSpanClass = spanSchedule[idx] ?? 'lg:col-span-6';

          return (
            <Reveal
              key={service.id}
              delayMs={idx * 55}
              className={`${colSpanClass} flex`}
            >
              <article className="glass-card group flex w-full flex-col justify-between rounded-2xl p-6 hover:-translate-y-0.5 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#8BD450]/30 bg-[#8BD450]/12 text-[#8BD450] transition-colors duration-200 group-hover:border-[#8BD450]/60 group-hover:bg-[#8BD450]/20">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-base font-bold tabular-nums text-[#9AA8C7]">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-extrabold leading-snug text-white sm:text-[1.35rem]">
                    {service.title}
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-[1.85] text-[#D0D8EB] sm:text-[0.95rem]">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/[0.09] pt-4 text-xs leading-6 text-[#9AA8C7]">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8BD450]/85"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
