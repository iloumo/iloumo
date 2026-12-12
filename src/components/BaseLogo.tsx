import type { SVGProps } from "react";

export function BaseLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id="bz-shield-grad" x1="6" y1="4" x2="38" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="bz-rim-grad" x1="4" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00E5FF" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>

      {/* Outer tactical shield */}
      <path
        d="M22 3L37 9.5V21.5C37 31.2 30.6 37.9 22 41C13.4 37.9 7 31.2 7 21.5V9.5L22 3Z"
        fill="url(#bz-shield-grad)"
        stroke="url(#bz-rim-grad)"
        strokeWidth="2.2"
      />

      {/* Coordinate crosshair */}
      <circle cx="22" cy="21" r="9.5" stroke="#00E5FF" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="3 2.5" />
      <path d="M22 8.5V13.5M22 28.5V33.5M9.5 21H14.5M29.5 21H34.5" stroke="#00E5FF" strokeWidth="1.8" strokeLinecap="round" />

      {/* Zero Core ("0") */}
      <rect x="18" y="15.5" width="8" height="11" rx="4" stroke="#FF6B00" strokeWidth="2.4" />
      <circle cx="22" cy="21" r="1.6" fill="#00E5FF" />
    </svg>
  );
}
