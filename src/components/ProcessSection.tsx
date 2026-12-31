import { PROCESS_STEPS } from '../data/siteContent';
import { Reveal } from './Reveal';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#8BD450]">روند همکاری</p>
          <h2
            className="mt-2.5 text-3xl font-extrabold leading-[1.28] tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
            style={{ textWrap: 'balance' }}
          >
            ساده، شفاف و در سه مرحله
          </h2>
          <p className="mt-4 text-sm leading-[1.85] text-[#C7D0E6] sm:text-base">
            بدون پیچیدگی‌های فنی و جلسات طولانی؛ مسیر ثبت سفارش تا تحویل نهایی
            طوری طراحی شده که سریع و مطمئن پیش بروید.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {PROCESS_STEPS.map((step, idx) => (
          <Reveal key={step.id} delayMs={idx * 80} className="flex">
            <div className="glass-card relative flex w-full flex-col rounded-2xl p-6 hover:-translate-y-0.5 sm:p-7">
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.1] pb-5">
                <span className="text-3xl font-extrabold tabular-nums text-[#8BD450]">
                  {step.index}
                </span>
                <span className="text-xs font-medium text-[#9AA8C7]">
                  مرحله {step.index} از ۰۳
                </span>
              </div>

              <h3 className="mt-6 text-xl font-extrabold text-white sm:text-[1.35rem]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.85] text-[#D0D8EB]">
                {step.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
