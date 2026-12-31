import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';
import { toggleFaqId } from '../utils/siteHelpers';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="text-sm font-semibold text-[#8BD450]">سوالات متداول</p>
            <h2
              className="mt-2.5 text-3xl font-extrabold leading-[1.28] tracking-tight text-white sm:text-4xl lg:text-[2.45rem]"
              style={{ textWrap: 'balance' }}
            >
              پاسخ به پرسش‌های پرتکرار پیش از سفارش
            </h2>
            <p className="mt-4 text-sm leading-[1.85] text-[#C7D0E6] sm:text-base">
              اگر سوال دیگری درباره نحوه همکاری، جزئیات فنی یا زمان‌بندی دارید،
              کافیست در اینستاگرام به ما پیام بدهید.
            </p>
          </div>
        </Reveal>

        <div className="space-y-3.5 lg:col-span-7">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-trigger`;

            return (
              <Reveal key={item.id} delayMs={idx * 45}>
                <div
                  className={`rounded-2xl ${
                    isOpen ? 'glass-card-highlight' : 'glass-card'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId((prev) => toggleFaqId(prev, item.id))}
                      className="flex min-h-[64px] w-full items-center justify-between gap-4 rounded-2xl px-6 py-4 text-right text-base font-bold text-white transition-colors hover:text-[#8BD450] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BD450]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#8BD450] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="accordion-panel"
                    data-open={isOpen}
                  >
                    <div className="accordion-inner">
                      <p className="border-t border-white/[0.1] px-6 pb-5 pt-4 text-sm leading-[1.9] text-[#D0D8EB]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
