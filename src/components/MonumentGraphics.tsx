import { useId } from 'react';

export function LaurelSprig({
  side = 'left',
  className = 'w-8 h-16',
}: {
  side?: 'left' | 'right';
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 46 92"
      fill="none"
      aria-hidden="true"
      className={`${side === 'right' ? '-scale-x-100' : ''} ${className}`}
    >
      {/* Main gracefully curved olive stem */}
      <path
        d="M34 86C16 69 11 44 19 19C21 13 23 8 25 5"
        stroke="#3F5030"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Subtle berry accents along inner curve */}
      <circle cx="24" cy="60" r="1.9" fill="#8C7E52" opacity="0.72" />
      <circle cx="20" cy="41" r="1.7" fill="#8C7E52" opacity="0.68" />
      <circle cx="22" cy="24" r="1.4" fill="#8C7E52" opacity="0.62" />
      {/* Left-facing outer olive leaves */}
      <path
        d="M21 71C11 70 5 64 5 60C12 61 18 65 21 71Z"
        fill="#4E613B"
      />
      <path
        d="M15 54C6 52 2 45 3 41C10 43 14 48 15 54Z"
        fill="#3F512F"
      />
      <path
        d="M15 37C7 33 5 26 7 22C13 25 15 31 15 37Z"
        fill="#536640"
      />
      <path
        d="M20 21C14 16 14 9 18 6C21 10 22 15 20 21Z"
        fill="#3F512F"
      />
      {/* Right-facing inner olive leaves */}
      <path
        d="M25 77C29 68 35 65 39 65C36 71 30 75 25 77Z"
        fill="#3E4F2E"
      />
      <path
        d="M18 60C24 51 30 49 34 50C30 56 24 59 18 60Z"
        fill="#62754C"
      />
      <path
        d="M16 43C22 36 28 34 32 36C27 41 21 43 16 43Z"
        fill="#435533"
      />
      <path
        d="M18 27C24 21 29 21 32 23C27 27 23 28 18 27Z"
        fill="#64774E"
      />
      {/* Tip leaf */}
      <path
        d="M24 12C26 6 29 2 33 1C31 7 28 10 24 12Z"
        fill="#536640"
      />
    </svg>
  );
}

export function SmallLaurelWreath({
  className = 'w-14 h-12',
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex items-center justify-center ${className}`}
    >
      <LaurelSprig side="left" className="w-5 h-11 absolute left-0" />
      <LaurelSprig side="right" className="w-5 h-11 absolute right-0" />
    </div>
  );
}

export function TorchBrazier({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 116"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="torch-aura" cx="60" cy="40" r="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6C97D" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#D6BA73" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#D6BA73" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="torch-flame-outer" x1="60" y1="6" x2="60" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F0D898" />
          <stop offset="60%" stopColor="#CCA85B" />
          <stop offset="100%" stopColor="#9E7B3B" />
        </linearGradient>
        <linearGradient id="torch-bowl" x1="20" y1="68" x2="100" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D4CCC0" />
          <stop offset="44%" stopColor="#FAF6EE" />
          <stop offset="100%" stopColor="#C1B7A4" />
        </linearGradient>
      </defs>

      {/* Soft warm brazier glow */}
      <circle cx="60" cy="40" r="42" fill="url(#torch-aura)" />

      {/* Stylized sculpted classical flame */}
      <path
        d="M59 64C49 56 44 43 49 28C51 36 55 37 54 27C53 19 56 12 60 6C59 15 65 20 65 30C65 34 64 38 62 41C68 35 70 28 69 22C75 30 76 41 72 50C70 55 66 60 61 64H59Z"
        fill="url(#torch-flame-outer)"
        fillOpacity="0.82"
        stroke="#A48141"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M60 62C54 55 53 45 57 35C58 41 61 42 62 36C66 44 65 55 60 62Z"
        fill="#FFF9EB"
        fillOpacity="0.88"
      />
      <path
        d="M44 61C38 52 38 40 43 32C42 41 46 49 51 55"
        stroke="#BFA05E"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M75 59C81 51 81 40 77 33C77 41 73 48 68 54"
        stroke="#BFA05E"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/* Brazier bowl */}
      <path
        d="M22 68H98L94 74C88 86 76 92 60 92C44 92 32 86 26 74L22 68Z"
        fill="url(#torch-bowl)"
        stroke="#A89F8D"
        strokeWidth="1.25"
      />
      <rect
        x="18"
        y="64"
        width="84"
        height="5"
        rx="2"
        fill="#F4F0E7"
        stroke="#A89F8D"
        strokeWidth="1.15"
      />
      <line x1="27" y1="75" x2="93" y2="75" stroke="#B7AE9B" strokeWidth="1" />
      <line x1="42" y1="83" x2="78" y2="83" stroke="#C5BDAB" strokeWidth="0.9" />
      <path
        d="M40 92L34 106H86L80 92"
        fill="url(#torch-bowl)"
        stroke="#A89F8D"
        strokeWidth="1.25"
      />
      <rect
        x="26"
        y="105"
        width="68"
        height="8"
        rx="1.5"
        fill="#E5DFD2"
        stroke="#A89F8D"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function IonicColumn({
  className = '',
  tall = false,
}: {
  className?: string;
  tall?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex flex-col items-center shrink-0 select-none ${
        tall ? 'w-10 sm:w-11' : 'w-8 sm:w-9'
      } ${className}`}
    >
      {/* Ionic Volute Capital */}
      <svg
        viewBox="0 0 48 28"
        fill="none"
        className="w-[128%] h-auto shrink-0 -mb-px z-10"
      >
        {/* Abacus slab */}
        <rect
          x="3"
          y="2"
          width="42"
          height="4.5"
          rx="0.75"
          fill="#EFECE4"
          stroke="#B5AC9A"
          strokeWidth="1.1"
        />
        {/* Volute bridge */}
        <path
          d="M5 6.5H43V16C43 20 39.5 23 35.5 23C32.2 23 30 20.5 30 17.5C30 15.2 31.8 13.8 33.8 13.8C35.2 13.8 36.2 14.8 36.2 16C36.2 17 35.4 17.7 34.4 17.7H13.6C12.6 17.7 11.8 17 11.8 16C11.8 14.8 12.8 13.8 14.2 13.8C16.2 13.8 18 15.2 18 17.5C18 20.5 15.8 23 12.5 23C8.5 23 5 20 5 16V6.5Z"
          fill="#EBE6DA"
          stroke="#B5AC9A"
          strokeWidth="1.1"
        />
        {/* Inner spiral lines */}
        <circle cx="11.5" cy="15.5" r="2.2" stroke="#ACA392" strokeWidth="0.9" />
        <circle cx="36.5" cy="15.5" r="2.2" stroke="#ACA392" strokeWidth="0.9" />
        {/* Echinus egg-ring collar */}
        <rect
          x="12"
          y="20.5"
          width="24"
          height="5"
          rx="1"
          fill="#E4DFD2"
          stroke="#B5AC9A"
          strokeWidth="1"
        />
        <line x1="17" y1="20.5" x2="17" y2="25.5" stroke="#BDB4A2" strokeWidth="0.8" />
        <line x1="24" y1="20.5" x2="24" y2="25.5" stroke="#BDB4A2" strokeWidth="0.8" />
        <line x1="31" y1="20.5" x2="31" y2="25.5" stroke="#BDB4A2" strokeWidth="0.8" />
      </svg>

      {/* Fluted limestone shaft stretching smoothly with card height */}
      <div
        className="w-[74%] flex-1 border-x border-[#B5AC9A]"
        style={{
          background:
            'linear-gradient(90deg, #CFC8B8 0%, #F4F1E8 34%, #EDE9DF 66%, #C5BDAC 100%)',
          backgroundImage:
            'repeating-linear-gradient(90deg, transparent 0px, transparent 4px, rgba(140,132,116,0.28) 4px, rgba(140,132,116,0.28) 5px), linear-gradient(90deg, #CEC7B6 0%, #F6F3EC 36%, #EAE5D9 68%, #C4BCA9 100%)',
        }}
      />

      {/* Moulded Attic Base */}
      <svg
        viewBox="0 0 44 20"
        fill="none"
        className="w-[116%] h-auto shrink-0 -mt-px z-10"
      >
        <rect
          x="8"
          y="1"
          width="28"
          height="4.5"
          rx="1.5"
          fill="#ECE8DE"
          stroke="#B5AC9A"
          strokeWidth="1.05"
        />
        <rect
          x="5"
          y="5.5"
          width="34"
          height="5"
          rx="2"
          fill="#E5E0D4"
          stroke="#B5AC9A"
          strokeWidth="1.05"
        />
        <rect
          x="2"
          y="10.5"
          width="40"
          height="8.5"
          rx="1"
          fill="#DDD7C8"
          stroke="#B5AC9A"
          strokeWidth="1.1"
        />
      </svg>
    </div>
  );
}

export function SteleSilhouette({
  variant = 'side',
  strokeClassName = 'stroke-[#9E947F]',
  innerStrokeClassName = 'stroke-[#C9BFAA]',
}: {
  variant?: 'center' | 'side';
  strokeClassName?: string;
  innerStrokeClassName?: string;
}) {
  const isCenter = variant === 'center';
  const uid = useId().replace(/:/g, '');
  const h = isCenter ? 470 : 414;
  const springY = 152;
  const dividerY = h - 76;
  const fillId = `stele-fill-${uid}`;
  const hoverId = `stele-hover-${uid}`;
  const clipId = `stele-clip-${uid}`;
  const rayFadeId = `stele-ray-${uid}`;

  // Exact tangent elliptical outer arch: center (180, 152), rx=178, ry=144 -> apex at y=8
  const outerPathOpen = `M 2 ${h} L 2 ${springY} A 178 144 0 0 1 358 ${springY} L 358 ${h}`;
  const outerPathClosed = `${outerPathOpen} Z`;

  // Exact concentric inner arch: uniform 12px border all the way from bottom wall over apex (y=20)
  const innerPathOpen = `M 14 ${h} L 14 ${springY} A 166 132 0 0 1 346 ${springY} L 346 ${h}`;
  const innerPathClosed = `${innerPathOpen} Z`;

  // Sunburst fan radiating cleanly from (180, 122) upward inside the dome
  const rayAngles = [-78, -62, -46, -30, -15, 0, 15, 30, 46, 62, 78];

  return (
    <svg
      viewBox={`0 0 360 ${h}`}
      fill="none"
      aria-hidden="true"
      className="w-full h-full block"
    >
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="0" y2={h} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5F0E5" />
          <stop offset="25%" stopColor="#FCFBF7" />
          <stop offset="80%" stopColor="#FAF7F1" />
          <stop offset="100%" stopColor="#EFEAE0" />
        </linearGradient>

        <radialGradient id={hoverId} cx="180" cy="140" r="260" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>

        {/* Fades dome rays smoothly into stone before the text area (zero hard edge) */}
        <linearGradient id={rayFadeId} x1="0" y1="18" x2="0" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <clipPath id={clipId}>
          <path d={innerPathClosed} />
        </clipPath>

        <mask id={`${rayFadeId}-mask`}>
          <rect x="0" y="0" width="360" height="130" fill={`url(#${rayFadeId})`} />
        </mask>
      </defs>

      {/* Single continuous seamless stone slab (exact vertical wall-to-arch tangent) */}
      <path d={outerPathClosed} fill={`url(#${fillId})`} />

      {/* Delicate carved sunburst rays clipped cleanly inside arch and smoothly faded out */}
      <g clipPath={`url(#${clipId})`} mask={`url(#${rayFadeId}-mask)`}>
        {rayAngles.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x2 = 180 + Math.sin(rad) * 185;
          const y2 = 122 - Math.cos(rad) * 145;
          return (
            <line
              key={deg}
              x1="180"
              y1="122"
              x2={x2}
              y2={y2}
              stroke={isCenter ? '#B9A372' : '#C3B699'}
              strokeWidth="1"
              strokeLinecap="round"
            />
          );
        })}
        {/* Soft inner arc accent mirroring the dome */}
        <ellipse
          cx="180"
          cy="152"
          rx="118"
          ry="92"
          stroke={isCenter ? '#C9B589' : '#D2C8B3'}
          strokeWidth="0.95"
          opacity="0.7"
        />
      </g>

      {/* Delicate diamond crest in upper dome center */}
      <polygon
        points="180,62 185.5,68 180,74 174.5,68"
        fill={isCenter ? '#BA974C' : '#536844'}
        fillOpacity="0.88"
      />
      <line x1="180" y1="26" x2="180" y2="57" stroke={isCenter ? '#C2AD7E' : '#C7BBA2'} strokeWidth="0.9" />

      {/* Subtle gallery light lift revealed on hover */}
      <path
        d={outerPathClosed}
        fill={`url(#${hoverId})`}
        className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
      />

      {/* Minimal engraved hairline separating main content from integrated logo chamber */}
      <line
        x1="34"
        y1={dividerY}
        x2="326"
        y2={dividerY}
        strokeWidth="1"
        strokeLinecap="round"
        className={`transition-colors duration-200 opacity-75 ${innerStrokeClassName}`}
      />

      {/* Continuous concentric inner double moulding (no seam, no kink, no tick marks) */}
      <path
        d={innerPathOpen}
        strokeWidth="1.15"
        strokeLinejoin="round"
        className={`transition-colors duration-200 ${innerStrokeClassName}`}
      />

      {/* Continuous outer cornice stroke (open base sits flush on plinth) */}
      <path
        d={outerPathOpen}
        strokeWidth={isCenter ? '1.85' : '1.65'}
        strokeLinejoin="round"
        className={`transition-colors duration-200 ${strokeClassName}`}
      />

      {/* Crisp keystone medallion seated on inner apex */}
      <circle
        cx="180"
        cy="20"
        r="5"
        fill="#FAF7F0"
        strokeWidth="1.15"
        className={`transition-colors duration-200 ${innerStrokeClassName}`}
      />
      <circle
        cx="180"
        cy="20"
        r="2"
        fill={isCenter ? '#B99242' : '#354D32'}
      />
    </svg>
  );
}

export function MonumentPlinth() {
  return (
    <div aria-hidden="true" className="relative w-full select-none -mt-px">
      {/* Upper ledge */}
      <div className="mx-1 sm:mx-2 h-2 bg-gradient-to-b from-[#F4F1E8] to-[#E2DDD0] border border-[#B5AC9A]" />

      {/* Meander frieze band + centered Omega medallion */}
      <div className="relative h-7 bg-[#E7E2D6] border-x border-b border-[#B5AC9A] flex items-center justify-center overflow-visible">
        <svg className="absolute inset-0 w-full h-full text-[#ACA391]" preserveAspectRatio="none">
          <defs>
            <pattern
              id="plinth-greek-key"
              width="28"
              height="16"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 13H12V3H5V9H9V6M12 13H28"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.15"
              />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            y="5"
            fill="url(#plinth-greek-key)"
            opacity="0.7"
          />
        </svg>

        {/* Centered Omega seal flanked by olive sprigs */}
        <div className="relative z-10 flex items-center justify-center">
          <svg
            viewBox="0 0 180 56"
            fill="none"
            className="w-40 sm:w-44 h-auto overflow-visible"
          >
            {/* Left sprig */}
            <path d="M56 36C38 35 24 28 14 19" stroke="#4B5A38" strokeWidth="1.15" strokeLinecap="round" />
            <path d="M44 33C42 26 45 21 48 19C49 24 47 30 44 33Z" fill="#5C6C44" />
            <path d="M35 30C29 24 28 18 30 15C34 19 36 25 35 30Z" fill="#4A5A37" />
            <path d="M25 25C18 22 15 17 16 14C21 16 24 21 25 25Z" fill="#5C6C44" />
            <path d="M38 34C32 37 26 37 23 34C27 31 33 31 38 34Z" fill="#66764E" />

            {/* Right sprig */}
            <g transform="translate(180 0) scale(-1 1)">
              <path d="M56 36C38 35 24 28 14 19" stroke="#4B5A38" strokeWidth="1.15" strokeLinecap="round" />
              <path d="M44 33C42 26 45 21 48 19C49 24 47 30 44 33Z" fill="#5C6C44" />
              <path d="M35 30C29 24 28 18 30 15C34 19 36 25 35 30Z" fill="#4A5A37" />
              <path d="M25 25C18 22 15 17 16 14C21 16 24 21 25 25Z" fill="#5C6C44" />
              <path d="M38 34C32 37 26 37 23 34C27 31 33 31 38 34Z" fill="#66764E" />
            </g>

            {/* Circular stone medallion */}
            <circle cx="90" cy="28" r="24" fill="#F4F1EA" stroke="#B5AC9A" strokeWidth="1.3" />
            <circle cx="90" cy="28" r="19" fill="#EBE6DA" stroke="#CFC8B8" strokeWidth="1" />
            <text
              x="90"
              y="36"
              textAnchor="middle"
              fill="#4B5A38"
              style={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontSize: '26px',
                fontWeight: 600,
              }}
            >
              Ω
            </text>
          </svg>
        </div>
      </div>

      {/* Bottom broad marble step */}
      <div className="mx-0 sm:-mx-3 h-3 bg-gradient-to-b from-[#ECE6D9] to-[#CFC7B5] border border-[#9E947F] rounded-b-[2px] shadow-[0_6px_14px_-6px_rgba(22,22,20,0.28)]" />
      {/* Grounded architectural shadow pool */}
      <div className="mx-4 sm:mx-8 h-3 bg-[radial-gradient(ellipse_at_center,rgba(22,24,20,0.22)_0%,transparent_72%)]" />
    </div>
  );
}

export function ConcaveCornerMask({
  position,
  bgFill = '#F6F2EA',
  strokeClassName = 'stroke-[#A89D89]',
  innerStrokeClassName = 'stroke-[#CEC5B2]',
  doubleFrame = false,
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  bgFill?: string;
  strokeClassName?: string;
  innerStrokeClassName?: string;
  doubleFrame?: boolean;
}) {
  const transforms: Record<typeof position, string> = {
    tl: 'top-[-1px] left-[-1px]',
    tr: 'top-[-1px] right-[-1px] -scale-x-100',
    bl: 'bottom-[-1px] left-[-1px] -scale-y-100',
    br: 'bottom-[-1px] right-[-1px] -scale-x-100 -scale-y-100',
  };

  if (doubleFrame) {
    return (
      <svg
        viewBox="0 0 22 22"
        fill="none"
        aria-hidden="true"
        className={`absolute w-[22px] h-[22px] pointer-events-none z-20 ${transforms[position]}`}
      >
        {/* Hide sharp square corner of the inner inset-[5px] border */}
        <path d="M0 0H21V6C17.5 13.2 13.2 17.5 6 21H0V0Z" fill="#FAF7F1" />
        {/* Mask outer corner with section parchment background */}
        <path d="M0 0H15C15 8.284 8.284 15 0 15V0Z" fill={bgFill} />
        {/* Outer carved concave border */}
        <path
          d="M15 0.5C15 8.5 8.5 15 0.5 15"
          strokeWidth="1.2"
          className={`transition-colors duration-200 ${strokeClassName}`}
        />
        {/* Concentric inner recessed border */}
        <path
          d="M21 6C17.5 13.2 13.2 17.5 6 21"
          strokeWidth="1.1"
          className={`transition-colors duration-200 ${innerStrokeClassName}`}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className={`absolute w-3.5 h-3.5 pointer-events-none z-10 ${transforms[position]}`}
    >
      {/* Masks outer square corner with section background */}
      <path d="M0 0H14C14 7.732 7.732 14 0 14V0Z" fill={bgFill} />
      {/* Concave carved border arc */}
      <path
        d="M14 0C14 7.732 7.732 14 0 14"
        strokeWidth="1.05"
        className={`transition-colors duration-200 ${strokeClassName}`}
      />
    </svg>
  );
}

export function SubtleMountainCorners() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none hidden sm:block absolute inset-x-0 bottom-0 h-44 overflow-hidden"
    >
      {/* Left misty limestone ridge */}
      <svg
        viewBox="0 0 360 140"
        fill="none"
        className="absolute bottom-0 left-0 w-80 lg:w-96 h-auto opacity-70"
      >
        <path
          d="M0 140V78L38 48L76 64L124 24L176 76L218 56L268 102L332 140H0Z"
          fill="#DCD5C6"
        />
        <path
          d="M124 24L146 54L124 72L104 54L124 24Z"
          fill="#C9C0AD"
          opacity="0.72"
        />
        <path
          d="M0 78L38 48L76 64L124 24L176 76L218 56L268 102L332 140"
          stroke="#B5AA96"
          strokeWidth="1"
        />
      </svg>

      {/* Right misty limestone ridge */}
      <svg
        viewBox="0 0 360 140"
        fill="none"
        className="absolute bottom-0 right-0 w-80 lg:w-96 h-auto opacity-65 -scale-x-100"
      >
        <path
          d="M0 140V84L52 50L92 70L148 34L206 88L272 114L318 140H0Z"
          fill="#DCD5C6"
        />
        <path
          d="M148 34L164 62L146 76L128 58L148 34Z"
          fill="#C9C0AD"
          opacity="0.7"
        />
        <path
          d="M0 84L52 50L92 70L148 34L206 88L272 114L318 140"
          stroke="#B5AA96"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
