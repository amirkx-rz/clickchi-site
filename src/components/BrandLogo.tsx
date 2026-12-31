interface BrandLogoProps {
  size?: number;
  className?: string;
}

/**
 * ClickChi inline SVG mark: lime-green mouse cursor arrow (#8BD450) centered
 * between crisp white code braces { } inside a deep navy (#141B3D) rounded square.
 */
export function BrandLogo({ size = 36, className = '' }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Rounded navy square container with delicate rim so it stays crisp on #141B3D */}
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="15"
        fill="#141B3D"
        stroke="rgba(139, 212, 80, 0.38)"
        strokeWidth="2"
      />
      {/* Left white curly brace { */}
      <path
        d="M21 18C17.8 18 16.5 19.6 16.5 22.4V27.6C16.5 29.9 15.2 31.3 13 32C15.2 32.7 16.5 34.1 16.5 36.4V41.6C16.5 44.4 17.8 46 21 46"
        stroke="#FFFFFF"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right white curly brace } */}
      <path
        d="M43 18C46.2 18 47.5 19.6 47.5 22.4V27.6C47.5 29.9 48.8 31.3 51 32C48.8 32.7 47.5 34.1 47.5 36.4V41.6C47.5 44.4 46.2 46 43 46"
        stroke="#FFFFFF"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Centered lime-green mouse cursor arrow */}
      <path
        d="M26.5 21.5L40.5 33.2L34.1 34.1L37.4 41.4L33.4 43.2L30.1 35.9L25.8 40.3L26.5 21.5Z"
        fill="#8BD450"
        stroke="#141B3D"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
