export function ChessEngineVisual() {
  const squares = Array.from({ length: 64 }, (_, i) => {
    const r = Math.floor(i / 8);
    const c = i % 8;
    const isDark = (r + c) % 2 === 1;
    // Highlighted knight attack/bitboard mask squares around center
    const isMask =
      (r === 2 && c === 3) ||
      (r === 2 && c === 5) ||
      (r === 3 && c === 2) ||
      (r === 3 && c === 6) ||
      (r === 5 && c === 2) ||
      (r === 5 && c === 6);
    return { r, c, isDark, isMask };
  });

  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      aria-hidden="true"
      className="w-full h-full block"
    >
      <defs>
        <radialGradient id="chess-glow" cx="180" cy="100" r="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6DCC4" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#F1ECE1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="chess-knight-grad" x1="145" y1="32" x2="215" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#28472D" />
          <stop offset="100%" stopColor="#142617" />
        </linearGradient>
      </defs>

      <rect width="360" height="200" fill="#F1ECE1" />
      <rect width="360" height="200" fill="url(#chess-glow)" />

      {/* Subtle centered 8x8 bitboard grid */}
      <g opacity="0.58" transform="translate(84, 8)">
        <rect x="0" y="0" width="192" height="184" stroke="#B7AE9B" strokeWidth="1" rx="2" />
        {squares.map(({ r, c, isDark, isMask }) => (
          <rect
            key={`${r}-${c}`}
            x={c * 24}
            y={r * 23}
            width="24"
            height="23"
            fill={
              isMask
                ? '#C6B07B'
                : isDark
                  ? '#DBD3C2'
                  : 'transparent'
            }
            fillOpacity={isMask ? '0.45' : isDark ? '0.52' : '0'}
          />
        ))}
        {/* Bitmask crosshair targets on legal knight squares */}
        {[
          [3, 2],
          [5, 2],
          [2, 3],
          [6, 3],
          [2, 5],
          [6, 5],
        ].map(([c, r]) => (
          <circle
            key={`dot-${c}-${r}`}
            cx={c * 24 + 12}
            cy={r * 23 + 11.5}
            r="3"
            fill="#2F4F35"
            opacity="0.65"
          />
        ))}
      </g>

      {/* Sculpted classical Chess Knight silhouette */}
      <g className="transition-transform duration-300 origin-[180px_110px] group-hover:scale-[1.04]">
        {/* Pedestal shadow */}
        <ellipse cx="180" cy="168" rx="42" ry="7" fill="#18271B" opacity="0.16" />

        {/* Knight figure */}
        <path
          d="M150 164H210V156C210 151 206 148 202 146C201 124 205 98 202 74C199 54 189 40 175 34L172 24L162 34C157 35 152 38 148 42L134 62C131 67 132 74 137 78L142 82C146 85 152 84 156 80L164 72C167 79 162 88 156 96C149 106 148 126 154 146C151 148 150 152 150 156V164Z"
          fill="url(#chess-knight-grad)"
          stroke="#0F1F12"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Carved ivory mane & contour highlight */}
        <path
          d="M174 42C184 48 193 62 195 79C197 99 194 123 195 142"
          stroke="#D4BD87"
          strokeWidth="1.75"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M158 52C155 56 154 61 154 66"
          stroke="#D4BD87"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.7"
        />
        {/* Eye detail */}
        <circle cx="159" cy="52" r="2.2" fill="#F2E4BE" />
        {/* Base trim lines */}
        <line x1="152" y1="154" x2="208" y2="154" stroke="#D4BD87" strokeWidth="1.5" />
        <line x1="146" y1="164" x2="214" y2="164" stroke="#2F4F35" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Subtle corner coordinates */}
      <text x="18" y="24" fill="#68665E" fontFamily="JetBrains Mono, monospace" fontSize="10" opacity="0.75">
        uint64_t
      </text>
      <text x="342" y="184" textAnchor="end" fill="#68665E" fontFamily="JetBrains Mono, monospace" fontSize="10" opacity="0.75">
        64-bit
      </text>
    </svg>
  );
}

export function RagNeuralVisual() {
  const nodes = [
    { x: 76, y: 54, label: 'doc' },
    { x: 64, y: 146, label: 'vec' },
    { x: 284, y: 54, label: 'ctx' },
    { x: 296, y: 146, label: 'ans' },
    { x: 122, y: 100, sm: true },
    { x: 238, y: 100, sm: true },
  ];

  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      aria-hidden="true"
      className="w-full h-full block"
    >
      <defs>
        <radialGradient id="rag-aura" cx="180" cy="100" r="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFCFA4" stopOpacity="0.62" />
          <stop offset="55%" stopColor="#D7E0D5" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F1ECE1" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="360" height="200" fill="#F1ECE1" />
      <rect width="360" height="200" fill="url(#rag-aura)" />

      {/* Concentric semantic retrieval rings */}
      <circle cx="180" cy="100" r="76" stroke="#BEB5A0" strokeWidth="1" strokeDasharray="4 4" />
      <circle cx="180" cy="100" r="52" stroke="#A6B3A4" strokeWidth="1" opacity="0.85" />

      {/* Retrieval signal paths */}
      <g stroke="#2F4F35" strokeWidth="1.35" opacity="0.55">
        <path d="M76 54 L122 100 L180 100" />
        <path d="M64 146 L122 100" />
        <path d="M180 100 L238 100 L284 54" />
        <path d="M238 100 L296 146" />
        <path d="M76 54 Q180 18 284 54" strokeDasharray="3 4" stroke="#A88E51" />
        <path d="M64 146 Q180 182 296 146" strokeDasharray="3 4" stroke="#A88E51" />
      </g>

      {/* Outer document & vector nodes */}
      {nodes.map((n, idx) =>
        n.sm ? (
          <g key={idx}>
            <circle cx={n.x} cy={n.y} r="7" fill="#FAF8F2" stroke="#2F4F35" strokeWidth="1.5" />
            <circle cx={n.x} cy={n.y} r="2.6" fill="#2F4F35" />
          </g>
        ) : (
          <g key={idx}>
            <rect
              x={n.x - 19}
              y={n.y - 16}
              width="38"
              height="32"
              rx="4"
              fill="#FAF8F2"
              stroke="#A9A08C"
              strokeWidth="1.25"
            />
            <line x1={n.x - 11} y1={n.y - 5} x2={n.x + 11} y2={n.y - 5} stroke="#2F4F35" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
            <line x1={n.x - 11} y1={n.y + 2} x2={n.x + 7} y2={n.y + 2} stroke="#8B8679" strokeWidth="1.4" strokeLinecap="round" />
            <line x1={n.x - 11} y1={n.y + 8} x2={n.x + 3} y2={n.y + 8} stroke="#B5954F" strokeWidth="1.4" strokeLinecap="round" />
          </g>
        ),
      )}

      {/* Center AI Synthesis Core */}
      <g className="transition-transform duration-300 origin-[180px_100px] group-hover:scale-[1.06]">
        <circle cx="180" cy="100" r="30" fill="#1C3420" stroke="#C5A35A" strokeWidth="2" />
        <circle cx="180" cy="100" r="22" stroke="#4D6E52" strokeWidth="1" strokeDasharray="3 2" />
        {/* 4-point classical AI spark */}
        <path
          d="M180 79 C182 91 189 98 201 100 C189 102 182 109 180 121 C178 109 171 102 159 100 C171 98 178 91 180 79 Z"
          fill="#F4E3B4"
        />
        <circle cx="180" cy="100" r="3.2" fill="#1C3420" />
      </g>

      {/* Subtle corner labels */}
      <text x="18" y="24" fill="#68665E" fontFamily="JetBrains Mono, monospace" fontSize="10" opacity="0.75">
        IPC↔BNS
      </text>
      <text x="342" y="184" textAnchor="end" fill="#68665E" fontFamily="JetBrains Mono, monospace" fontSize="10" opacity="0.75">
        LangGraph
      </text>
    </svg>
  );
}

export function FpgaCircuitVisual() {
  const pins = [148, 164, 180, 196, 212];
  const sidePins = [68, 84, 100, 116, 132];

  return (
    <svg
      viewBox="0 0 360 200"
      fill="none"
      aria-hidden="true"
      className="w-full h-full block"
    >
      <defs>
        <radialGradient id="fpga-glow" cx="180" cy="100" r="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D7E0D5" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#F1ECE1" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="360" height="200" fill="#F1ECE1" />
      <rect width="360" height="200" fill="url(#fpga-glow)" />

      {/* Subtle PCB signal trace network */}
      <g stroke="#2F4F35" strokeWidth="1.25" opacity="0.45">
        <path d="M22 68 H130" />
        <path d="M40 84 H130" />
        <path d="M18 100 H130" />
        <path d="M46 116 H130" />
        <path d="M26 132 H130" />

        <path d="M230 68 H338" />
        <path d="M230 84 H316" />
        <path d="M230 100 H342" />
        <path d="M230 116 H310" />
        <path d="M230 132 H334" />

        <path d="M148 50 V22 H112" />
        <path d="M164 50 V16" />
        <path d="M180 50 V14" />
        <path d="M196 50 V16" />
        <path d="M212 50 V22 H248" />

        <path d="M148 150 V178 H112" />
        <path d="M164 150 V184" />
        <path d="M180 150 V186" />
        <path d="M196 150 V184" />
        <path d="M212 150 V178 H248" />
      </g>

      {/* PCB via terminals */}
      {[
        [22, 68], [40, 84], [18, 100], [46, 116], [26, 132],
        [338, 68], [316, 84], [342, 100], [310, 116], [334, 132],
        [112, 22], [248, 22], [112, 178], [248, 178],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3" fill="#FAF8F2" stroke="#B5954F" strokeWidth="1.4" />
      ))}

      {/* Central Hardcaml RTL Silicon Chip Package */}
      <g className="transition-transform duration-300 origin-[180px_100px] group-hover:scale-[1.04]">
        {/* Package pins */}
        {pins.map((x) => (
          <g key={`v-${x}`}>
            <rect x={x - 2.5} y="42" width="5" height="10" rx="1" fill="#C4A257" />
            <rect x={x - 2.5} y="148" width="5" height="10" rx="1" fill="#C4A257" />
          </g>
        ))}
        {sidePins.map((y) => (
          <g key={`h-${y}`}>
            <rect x="122" y={y - 2.5} width="10" height="5" rx="1" fill="#C4A257" />
            <rect x="228" y={y - 2.5} width="10" height="5" rx="1" fill="#C4A257" />
          </g>
        ))}

        {/* Dark silicon die body */}
        <rect
          x="130"
          y="50"
          width="100"
          height="100"
          rx="8"
          fill="#1B321F"
          stroke="#0F1F12"
          strokeWidth="1.8"
        />
        <rect
          x="139"
          y="59"
          width="82"
          height="82"
          rx="4"
          stroke="#C8A964"
          strokeWidth="1"
          opacity="0.7"
        />

        {/* Clocked 0–99 Safe Dial motif inside chip */}
        <circle cx="180" cy="100" r="27" stroke="#E6D2A2" strokeWidth="1.6" strokeDasharray="3 3" />
        <circle cx="180" cy="100" r="19" fill="#234128" stroke="#628065" strokeWidth="1" />
        <line x1="180" y1="100" x2="193" y2="85" stroke="#F4E3B4" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="180" cy="100" r="3.5" fill="#F4E3B4" />
        <text
          x="180"
          y="135"
          textAnchor="middle"
          fill="#D4BD87"
          fontFamily="JetBrains Mono, monospace"
          fontSize="7.5"
          letterSpacing="1.2"
        >
          MOD-100
        </text>
      </g>

      {/* Subtle corner labels */}
      <text x="18" y="24" fill="#68665E" fontFamily="JetBrains Mono, monospace" fontSize="10" opacity="0.75">
        RTL
      </text>
      <text x="342" y="184" textAnchor="end" fill="#68665E" fontFamily="JetBrains Mono, monospace" fontSize="10" opacity="0.75">
        Hardcaml
      </text>
    </svg>
  );
}
