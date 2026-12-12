import type { CardArtworkKey } from "@/lib/types";

interface CardArtworkProps {
  artwork: CardArtworkKey;
}

export function CardArtwork({ artwork }: CardArtworkProps) {
  switch (artwork) {
    case "recon-map":
      return (
        <svg viewBox="0 0 600 600" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="art-recon-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#064E3B" />
              <stop offset="55%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
            <radialGradient id="art-recon-glow" cx="62%" cy="38%" r="55%">
              <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="600" height="600" fill="url(#art-recon-bg)" />
          <rect width="600" height="600" fill="url(#art-recon-glow)" />
          {/* Topographic contour lines */}
          <g fill="none" stroke="#34D399" strokeOpacity="0.28" strokeWidth="2">
            <path d="M-40 160 Q140 80 280 180 T640 140" />
            <path d="M-40 240 Q160 150 320 250 T640 220" />
            <path d="M-40 320 Q170 230 350 330 T640 300" />
            <path d="M120 470 C190 360 360 350 470 430 C540 480 560 560 440 610" />
            <circle cx="380" cy="220" r="140" strokeDasharray="6 6" />
            <circle cx="380" cy="220" r="85" stroke="#00E5FF" strokeOpacity="0.4" />
          </g>
          {/* Tactical grid */}
          <g stroke="#94A3B8" strokeOpacity="0.14" strokeWidth="1">
            <path d="M150 0V600M300 0V600M450 0V600M0 150H600M0 300H600M0 450H600" />
          </g>
          {/* Recon Route */}
          <path
            d="M110 420 C175 350 180 270 250 250 C315 232 330 295 380 220 C420 160 465 150 505 115"
            fill="none"
            stroke="#FF6B00"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="14 10"
          />
          {/* Waypoint pins */}
          <circle cx="110" cy="420" r="14" fill="#00E5FF" />
          <circle cx="110" cy="420" r="6" fill="#0F172A" />
          <circle cx="250" cy="250" r="12" fill="#34D399" />
          <circle cx="380" cy="220" r="18" fill="#FF6B00" fillOpacity="0.3" stroke="#FF6B00" strokeWidth="3" />
          <circle cx="380" cy="220" r="7" fill="#FF6B00" />
          {/* Compass rose */}
          <g transform="translate(470, 125)">
            <circle r="44" fill="#0F172A" fillOpacity="0.72" stroke="#00E5FF" strokeWidth="2" />
            <polygon points="0,-32 9,0 0,8 -9,0" fill="#FF6B00" />
            <polygon points="0,32 9,0 0,-8 -9,0" fill="#E2E8F0" fillOpacity="0.7" />
          </g>
        </svg>
      );

    case "heracles-myth":
      return (
        <svg viewBox="0 0 800 400" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="art-myth-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#451A03" />
              <stop offset="48%" stopColor="#7C2D12" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <radialGradient id="art-myth-sun" cx="72%" cy="32%" r="48%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="400" fill="url(#art-myth-bg)" />
          <rect width="800" height="400" fill="url(#art-myth-sun)" />
          {/* Greek temple columns silhouette */}
          <g fill="#0F172A" fillOpacity="0.55">
            <rect x="70" y="95" width="34" height="270" rx="4" />
            <rect x="135" y="95" width="34" height="270" rx="4" />
            <rect x="200" y="95" width="34" height="270" rx="4" />
            <polygon points="48,95 256,95 152,38" />
          </g>
          {/* Radiant sun & hydra flame arcs */}
          <circle cx="575" cy="145" r="78" fill="#F59E0B" fillOpacity="0.22" stroke="#FBBF24" strokeWidth="3" />
          <circle cx="575" cy="145" r="46" fill="#FF6B00" fillOpacity="0.35" />
          {/* Golden shield & spear */}
          <g transform="translate(575, 145)">
            <circle r="60" fill="none" stroke="#FDE68A" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="8 6" />
            <path d="M-95 75 L95 -75" stroke="#00E5FF" strokeWidth="5" strokeLinecap="round" />
            <polygon points="104,-82 82,-76 98,-58" fill="#00E5FF" />
          </g>
          {/* Twelve stars arc */}
          <g fill="#FDE68A">
            <circle cx="340" cy="86" r="4" />
            <circle cx="385" cy="64" r="3" />
            <circle cx="435" cy="52" r="5" />
            <circle cx="490" cy="48" r="3.5" />
            <circle cx="660" cy="62" r="4" />
            <circle cx="715" cy="94" r="4.5" />
          </g>
        </svg>
      );

    case "chess-endgame":
      return (
        <svg viewBox="0 0 400 400" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="art-chess-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>
          <rect width="400" height="400" fill="url(#art-chess-bg)" />
          {/* Tilted perspective board */}
          <g transform="translate(200,195) rotate(-14)">
            <rect x="-130" y="-130" width="260" height="260" rx="16" fill="#0F172A" stroke="#00E5FF" strokeOpacity="0.45" strokeWidth="3" />
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3].map((col) => {
                const isLight = (row + col) % 2 === 0;
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={-120 + col * 60}
                    y={-120 + row * 60}
                    width="60"
                    height="60"
                    fill={isLight ? "#334155" : "#1E293B"}
                  />
                );
              }),
            )}
            {/* Attack vector */}
            <path d="M-30 90 L90 -30" stroke="#FF6B00" strokeWidth="8" strokeLinecap="round" />
            <polygon points="100,-40 72,-34 94,-12" fill="#FF6B00" />
            {/* Stylized Rook piece */}
            <g transform="translate(-30, 88)" fill="#00E5FF">
              <rect x="-16" y="10" width="32" height="10" rx="3" />
              <rect x="-11" y="-14" width="22" height="24" rx="2" />
              <path d="M-15 -22H-7V-16H-3V-22H3V-16H7V-22H15V-12H-15Z" />
            </g>
            {/* Target King crown */}
            <circle cx="90" cy="-30" r="24" fill="#FF6B00" fillOpacity="0.25" stroke="#FF6B00" strokeWidth="3" />
            <path d="M77 -22 L83 -42 L90 -30 L97 -42 L103 -22 Z" fill="#FDE68A" />
          </g>
        </svg>
      );

    case "air-car":
      return (
        <svg viewBox="0 0 400 400" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="art-car-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#083344" />
              <stop offset="60%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#164E63" />
            </linearGradient>
          </defs>
          <rect width="400" height="400" fill="url(#art-car-bg)" />
          {/* Speed wind lines */}
          <g stroke="#00E5FF" strokeOpacity="0.45" strokeLinecap="round">
            <line x1="32" y1="115" x2="160" y2="115" strokeWidth="4" />
            <line x1="20" y1="150" x2="120" y2="150" strokeWidth="3" />
            <line x1="48" y1="265" x2="365" y2="265" strokeWidth="3" strokeOpacity="0.25" />
          </g>
          {/* Exhaust air stream */}
          <path d="M120 185 C80 175 55 190 35 178 M120 198 C75 204 52 222 25 216" stroke="#FF6B00" strokeWidth="5" strokeLinecap="round" fill="none" />
          {/* Balloon */}
          <ellipse cx="165" cy="145" rx="64" ry="42" transform="rotate(-12 165 145)" fill="#FF6B00" />
          <ellipse cx="150" cy="133" rx="22" ry="10" transform="rotate(-12 150 133)" fill="#FDBA74" fillOpacity="0.55" />
          {/* Straw nozzle */}
          <rect x="115" y="182" width="110" height="12" rx="6" fill="#00E5FF" />
          {/* Cardboard Chassis */}
          <path d="M135 202 L295 202 L322 232 L120 232 Z" fill="#F59E0B" />
          {/* Bottle cap wheels */}
          <circle cx="162" cy="242" r="28" fill="#0F172A" stroke="#00E5FF" strokeWidth="6" />
          <circle cx="162" cy="242" r="9" fill="#FF6B00" />
          <circle cx="282" cy="242" r="28" fill="#0F172A" stroke="#00E5FF" strokeWidth="6" />
          <circle cx="282" cy="242" r="9" fill="#FF6B00" />
          {/* 10M badge */}
          <rect x="268" y="64" width="84" height="34" rx="10" fill="#00E5FF" fillOpacity="0.18" stroke="#00E5FF" strokeWidth="1.8" />
          <text x="310" y="86" textAnchor="middle" fill="#00E5FF" fontSize="16" fontWeight="700" fontFamily="monospace">
            10.6M
          </text>
        </svg>
      );

    case "tank-armor":
      return (
        <svg viewBox="0 0 800 400" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="art-tank-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="55%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          <rect width="800" height="400" fill="url(#art-tank-bg)" />
          {/* Blueprint grid */}
          <g stroke="#00E5FF" strokeOpacity="0.12" strokeWidth="1">
            <path d="M0 80H800M0 160H800M0 240H800M0 320H800M160 0V400M320 0V400M480 0V400M640 0V400" />
          </g>
          {/* Stylized tank silhouette */}
          <g transform="translate(175, 110)">
            {/* Barrel */}
            <rect x="220" y="62" width="230" height="16" rx="4" fill="#64748B" />
            <rect x="425" y="57" width="28" height="26" rx="3" fill="#94A3B8" />
            {/* Turret */}
            <polygon points="75,95 125,42 265,42 300,95" fill="#475569" stroke="#00E5FF" strokeWidth="2.5" />
            {/* ERA Explosive Reactive Armor blocks */}
            <g fill="#FF6B00" stroke="#FDBA74" strokeWidth="1.5">
              <rect x="235" y="48" width="26" height="16" rx="2" transform="rotate(20 235 48)" />
              <rect x="262" y="58" width="26" height="16" rx="2" transform="rotate(20 262 58)" />
              <rect x="285" y="106" width="28" height="16" rx="2" transform="rotate(-14 285 106)" />
              <rect x="316" y="99" width="28" height="16" rx="2" transform="rotate(-14 316 99)" />
            </g>
            {/* Hull & tracks */}
            <polygon points="25,138 65,98 338,98 368,138" fill="#334155" stroke="#94A3B8" strokeWidth="2" />
            <rect x="32" y="138" width="326" height="44" rx="22" fill="#0F172A" stroke="#64748B" strokeWidth="4" />
            {[70, 128, 186, 244, 302].map((cx) => (
              <circle key={cx} cx={cx} cy="160" r="14" fill="#475569" stroke="#94A3B8" strokeWidth="2" />
            ))}
          </g>
          {/* Deflection burst */}
          <g transform="translate(555, 150)">
            <circle r="36" fill="#FF6B00" fillOpacity="0.25" />
            <path d="M55 -28 L8 -4 L45 24" fill="none" stroke="#00E5FF" strokeWidth="4" strokeLinecap="round" />
            <polygon points="-24,0 -4,-18 -10,0 10,12 -14,14 -28,28" fill="#FBBF24" />
          </g>
        </svg>
      );

    case "east-wind":
      return (
        <svg viewBox="0 0 600 600" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="art-wind-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="50%" stopColor="#1E3A8A" />
              <stop offset="100%" stopColor="#7C2D12" />
            </linearGradient>
          </defs>
          <rect width="600" height="600" fill="url(#art-wind-bg)" />
          {/* Swirling East Wind */}
          <g fill="none" stroke="#00E5FF" strokeLinecap="round">
            <path d="M50 180 C160 120 260 220 380 150 C450 110 510 130 535 170 C550 198 522 225 492 212" strokeWidth="7" strokeOpacity="0.8" />
            <path d="M30 245 C140 205 245 280 355 235 C425 208 465 238 450 265" strokeWidth="5" strokeOpacity="0.5" />
            <path d="M90 120 C190 82 290 140 410 95" strokeWidth="4" strokeOpacity="0.35" />
          </g>
          {/* River waves */}
          <g fill="none" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="4">
            <path d="M0 440 Q75 415 150 440 T300 440 T450 440 T600 440" />
            <path d="M0 495 Q75 470 150 495 T300 495 T450 495 T600 495" />
          </g>
          {/* Fire ships & sails */}
          <g transform="translate(155, 345)">
            <path d="M0 55 L140 55 L118 88 L22 88 Z" fill="#1E293B" stroke="#F59E0B" strokeWidth="2.5" />
            <path d="M68 55 L68 -35 L118 35 Z" fill="#FF6B00" />
            <path d="M62 55 L62 -20 L25 40 Z" fill="#FBBF24" fillOpacity="0.85" />
          </g>
          <g transform="translate(345, 315) scale(0.9)">
            <path d="M0 55 L140 55 L118 88 L22 88 Z" fill="#1E293B" stroke="#00E5FF" strokeWidth="2.5" />
            <path d="M68 55 L68 -35 L118 35 Z" fill="#F97316" />
          </g>
          {/* Strategy hex badge */}
          <polygon points="485,82 522,103 522,145 485,166 448,145 448,103" fill="#0F172A" fillOpacity="0.7" stroke="#FBBF24" strokeWidth="2.5" />
          <text x="485" y="131" textAnchor="middle" fill="#FDE68A" fontSize="20" fontWeight="700">
            风
          </text>
        </svg>
      );

    case "reaction-radar":
      return (
        <svg viewBox="0 0 400 400" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <radialGradient id="art-radar-bg" cx="50%" cy="46%" r="65%">
              <stop offset="0%" stopColor="#0E7490" />
              <stop offset="65%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#020617" />
            </radialGradient>
          </defs>
          <rect width="400" height="400" fill="url(#art-radar-bg)" />
          <g transform="translate(200, 175)">
            <circle r="135" fill="none" stroke="#00E5FF" strokeOpacity="0.25" strokeWidth="2" />
            <circle r="95" fill="none" stroke="#00E5FF" strokeOpacity="0.4" strokeWidth="2" />
            <circle r="55" fill="none" stroke="#00E5FF" strokeOpacity="0.6" strokeWidth="2" />
            <path d="M0 0 L95 -95 A135 135 0 0 1 135 0 Z" fill="#00E5FF" fillOpacity="0.22" />
            <line x1="-145" y1="0" x2="145" y2="0" stroke="#00E5FF" strokeOpacity="0.25" strokeWidth="1.5" />
            <line x1="0" y1="-145" x2="0" y2="145" stroke="#00E5FF" strokeOpacity="0.25" strokeWidth="1.5" />
            {/* Lightning core */}
            <polygon points="8,-34 -18,4 2,4 -8,36 22,-4 2,-4" fill="#FF6B00" />
          </g>
        </svg>
      );

    case "jump-rope":
      return (
        <svg viewBox="0 0 400 400" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="art-rope-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7C2D12" />
              <stop offset="55%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
          </defs>
          <rect width="400" height="400" fill="url(#art-rope-bg)" />
          {/* 7-day progress bars */}
          <g transform="translate(62, 100)">
            {[46, 58, 72, 80, 96, 112, 134].map((h, idx) => (
              <rect
                key={idx}
                x={idx * 40}
                y={140 - h}
                width="26"
                height={h}
                rx="6"
                fill={idx === 6 ? "#FF6B00" : "#00E5FF"}
                fillOpacity={0.35 + idx * 0.09}
              />
            ))}
          </g>
          {/* Dynamic jump-rope arc */}
          <path
            d="M72 238 C140 82 260 82 328 238"
            fill="none"
            stroke="#FF6B00"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="72" cy="238" r="10" fill="#00E5FF" />
          <circle cx="328" cy="238" r="10" fill="#00E5FF" />
        </svg>
      );
  }
}
