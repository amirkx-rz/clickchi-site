import { BRAND } from '../data/siteContent';

/**
 * Striking animated hero focal motif echoing ClickChi's logo:
 * crisp white code braces { } framing a glowing lime-green (#8BD450) cursor arrow
 * with subtle click ripple and floating motion (compositor-only animations).
 */
export function HeroMotif() {
  return (
    <div className="relative flex h-full min-h-[300px] items-center justify-center overflow-hidden rounded-3xl border border-white/[0.11] bg-gradient-to-br from-[#1B2450]/90 via-[#141B3D]/95 to-[#0D1229]/95 p-6 shadow-[0_24px_80px_-28px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:min-h-[380px] sm:p-8 lg:min-h-[430px]">
      {/* Subtle inner grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
          maskImage:
            'radial-gradient(circle at center, black 38%, transparent 82%)',
          WebkitMaskImage:
            'radial-gradient(circle at center, black 38%, transparent 82%)',
        }}
      />

      {/* Soft lime core aura behind cursor */}
      <div
        className="animate-motif-glow pointer-events-none absolute h-64 w-64 rounded-full blur-[78px] sm:h-80 sm:w-80"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle, rgba(139,212,80,0.34) 0%, rgba(139,212,80,0.08) 52%, transparent 74%)',
        }}
      />

      {/* Decorative top hairline bar */}
      <div
        className="pointer-events-none absolute inset-x-6 top-5 flex items-center justify-between text-[11px] font-mono text-[#9AA8C7]"
        dir="ltr"
        aria-hidden="true"
      >
        <span>{BRAND.domain}</span>
        <span>{BRAND.instagramHandle}</span>
      </div>

      {/* Main animated SVG composition: { cursor } */}
      <div className="relative z-10 flex w-full max-w-[380px] items-center justify-center py-6">
        <svg
          viewBox="0 0 360 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full select-none overflow-visible"
          role="img"
          aria-label="نماد گرافیکی کلیکچی: نشانگر ماوس سبز لیمویی میان کروشه‌های کد سفید"
        >
          {/* Subtle concentric orbit rings */}
          <circle
            cx="180"
            cy="140"
            r="116"
            stroke="rgba(139, 212, 80, 0.14)"
            strokeWidth="1.25"
            strokeDasharray="6 8"
            className="animate-motif-ring"
          />
          <circle
            cx="180"
            cy="140"
            r="86"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1"
          />

          {/* Rounded inner navy mark card */}
          <rect
            x="92"
            y="52"
            width="176"
            height="176"
            rx="42"
            fill="rgba(20, 27, 61, 0.85)"
            stroke="rgba(139, 212, 80, 0.28)"
            strokeWidth="1.75"
          />

          {/* Left white curly brace { */}
          <g className="animate-brace-left">
            <path
              d="M92 64C74 64 66 74 66 91V115C66 128 58 136 44 140C58 144 66 152 66 165V189C66 206 74 216 92 216"
              stroke="#FFFFFF"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Right white curly brace } */}
          <g className="animate-brace-right">
            <path
              d="M268 64C286 64 294 74 294 91V115C294 128 302 136 316 140C302 144 294 152 294 165V189C294 206 286 216 268 216"
              stroke="#FFFFFF"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Calm expanding click ripple at cursor tip */}
          <circle
            cx="154"
            cy="96"
            r="14"
            stroke="#8BD450"
            strokeWidth="2.4"
            className="animate-click-ripple"
          />
          <circle
            cx="154"
            cy="96"
            r="14"
            stroke="#8BD450"
            strokeWidth="1.6"
            className="animate-click-ripple-delayed"
          />

          {/* Large lime-green mouse cursor arrow */}
          <g className="animate-cursor-float">
            <path
              d="M151 91L221 150L188.5 154.5L205.5 192.5L184.5 202L167.5 164L145 186.5L151 91Z"
              fill="#8BD450"
              stroke="#0F1533"
              strokeWidth="4"
              strokeLinejoin="round"
              style={{
                filter: 'drop-shadow(0 14px 28px rgba(139, 212, 80, 0.36))',
              }}
            />
            {/* Crisp subtle inner highlight along cursor leading edge */}
            <path
              d="M157 104L153.2 169L166.5 156"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>

      {/* Bottom quiet caption */}
      <div className="pointer-events-none absolute inset-x-6 bottom-5 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-3.5">
        <p className="text-xs font-medium text-[#C7D0E6]">
          طراحی دقیق، اجرا سریع برای کسب‌وکارهای تهران
        </p>
        <span className="shrink-0 font-mono text-xs font-medium text-[#8BD450]" dir="ltr">
          {'{ }'}
        </span>
      </div>
    </div>
  );
}
