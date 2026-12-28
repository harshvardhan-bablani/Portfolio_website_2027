import { useId } from 'react';
import {
  SKILL_GROUPS,
  type SkillEntry,
  type SkillGroup,
} from '../data/portfolioData';
import { LaurelSprig } from './MonumentGraphics';
import { SkillBrandIcon } from './SkillBrandIcons';

interface BookCloth {
  cover: string;
  spine: string;
  edge: string;
  gilt: string;
  ink: string;
}

/* Unified warm antique-linen & vellum cloth bindings — colorful logos sit directly on the cover with zero white patch */
const BOOK_CLOTHS: Record<string, BookCloth> = {
  ivory: {
    cover: '#FAF6EC',
    spine: '#E0D6C1',
    edge: '#BEB299',
    gilt: '#B38E43',
    ink: '#181A17',
  },
  sage: {
    cover: '#E7EEE3',
    spine: '#C3D0BC',
    edge: '#A1B197',
    gilt: '#9B8242',
    ink: '#162018',
  },
  parchment: {
    cover: '#F3EAD7',
    spine: '#D6C5A5',
    edge: '#B7A483',
    gilt: '#A8823A',
    ink: '#1D1913',
  },
  sky: {
    cover: '#E6EEF2',
    spine: '#BFCFD8',
    edge: '#9CB0BC',
    gilt: '#947E47',
    ink: '#151E24',
  },
  blush: {
    cover: '#F2E6E4',
    spine: '#D3BBB6',
    edge: '#B49A94',
    gilt: '#A88244',
    ink: '#221716',
  },
  sand: {
    cover: '#EFE5D2',
    spine: '#CEBE9F',
    edge: '#B19F7F',
    gilt: '#A37D3B',
    ink: '#1F1A12',
  },
  mist: {
    cover: '#E9EAE6',
    spine: '#C7C9C1',
    edge: '#A8ABA1',
    gilt: '#99824D',
    ink: '#181A18',
  },
  lavender: {
    cover: '#ECE8F0',
    spine: '#C9C0D2',
    edge: '#A99FB4',
    gilt: '#9B804B',
    ink: '#1D1922',
  },
};

const SKILL_CLOTH: Record<string, BookCloth> = {
  // I. Languages (7)
  'C++ (C++17/20)': BOOK_CLOTHS.sky,
  C: BOOK_CLOTHS.mist,
  Rust: BOOK_CLOTHS.blush,
  Python: BOOK_CLOTHS.sage,
  Kotlin: BOOK_CLOTHS.lavender,
  'Hardcaml (OCaml)': BOOK_CLOTHS.sand,
  SQL: BOOK_CLOTHS.ivory,
  // II. Core (4)
  'Data Structures & Algorithms': BOOK_CLOTHS.sage,
  'Object-Oriented Programming (OOP)': BOOK_CLOTHS.sky,
  'Quantitative Modeling': BOOK_CLOTHS.parchment,
  'Statistical Inference': BOOK_CLOTHS.lavender,
  // III. AI & Data (10)
  NumPy: BOOK_CLOTHS.sky,
  pandas: BOOK_CLOTHS.lavender,
  LangGraph: BOOK_CLOTHS.sage,
  LangChain: BOOK_CLOTHS.ivory,
  ChromaDB: BOOK_CLOTHS.blush,
  BM25: BOOK_CLOTHS.parchment,
  'sentence-transformers': BOOK_CLOTHS.sand,
  Pydantic: BOOK_CLOTHS.blush,
  Ollama: BOOK_CLOTHS.mist,
  RAG: BOOK_CLOTHS.sky,
  // IV. Systems & Tools (10)
  PostgreSQL: BOOK_CLOTHS.sky,
  SQLite: BOOK_CLOTHS.mist,
  FastAPI: BOOK_CLOTHS.sage,
  Streamlit: BOOK_CLOTHS.blush,
  Linux: BOOK_CLOTHS.parchment,
  CMake: BOOK_CLOTHS.blush,
  'GCC & Clang': BOOK_CLOTHS.ivory,
  Git: BOOK_CLOTHS.sand,
  'GitHub Actions': BOOK_CLOTHS.sage,
  Firebase: BOOK_CLOTHS.parchment,
};

/* Gentle organic standing book height rhythm */
const BOOK_HEIGHTS = [
  'min-h-[126px]',
  'min-h-[138px]',
  'min-h-[130px]',
  'min-h-[142px]',
  'min-h-[122px]',
  'min-h-[134px]',
];

function LibraryPediment() {
  const uid = useId().replace(/:/g, '');
  const tympId = `lib-tymp-${uid}`;
  const friezeId = `lib-frieze-${uid}`;

  return (
    <div className="relative w-full select-none" aria-hidden="true">
      <svg viewBox="0 0 1120 114" fill="none" className="w-full h-auto block">
        <defs>
          <linearGradient id={tympId} x1="560" y1="12" x2="560" y2="74" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FAF7F0" />
            <stop offset="100%" stopColor="#E9E2D2" />
          </linearGradient>
          <linearGradient id={friezeId} x1="0" y1="74" x2="0" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F3EEE4" />
            <stop offset="65%" stopColor="#E7E0D0" />
            <stop offset="100%" stopColor="#DBD2BE" />
          </linearGradient>
        </defs>

        {/* Central peak acroterion finial */}
        <path
          d="M542 12C548 12 553 6 560 2C567 6 572 12 578 12Z"
          fill="#EAE2D2"
          stroke="#9E9178"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Corner acroterion blocks */}
        <path d="M18 72L28 60L38 72Z" fill="#E8E0D0" stroke="#9E9178" strokeWidth="1.15" />
        <path d="M1082 72L1092 60L1102 72Z" fill="#E8E0D0" stroke="#9E9178" strokeWidth="1.15" />

        {/* Outer triangular marble pediment */}
        <polygon
          points="8,74 560,11 1112,74"
          fill={`url(#${tympId})`}
          stroke="#9A8D74"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Recessed inner tympanum triangle */}
        <polygon
          points="72,69 560,21 1048,69"
          fill="#F2ECE0"
          stroke="#BFB49D"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />

        {/* Subtle antique-brass diamond emblem inside tympanum */}
        <path
          d="M560 32L570 46L560 60L550 46Z"
          fill="#EFE2C2"
          stroke="#A88A47"
          strokeWidth="1.15"
        />
        <circle cx="560" cy="46" r="2.6" fill="#A88A47" />
        <line x1="360" y1="46" x2="498" y2="46" stroke="#C8BDAA" strokeWidth="1" />
        <line x1="622" y1="46" x2="760" y2="46" stroke="#C8BDAA" strokeWidth="1" />

        {/* Main entablature cornice beam */}
        <rect
          x="2"
          y="74"
          width="1116"
          height="7"
          rx="1"
          fill="#F5F1E8"
          stroke="#9A8D74"
          strokeWidth="1.35"
        />

        {/* Architrave frieze band */}
        <rect
          x="10"
          y="81"
          width="1100"
          height="26"
          fill={`url(#${friezeId})`}
          stroke="#A2957C"
          strokeWidth="1.25"
        />

        {/* Repeating classical dentils */}
        {Array.from({ length: 16 }).map((_, idx) => (
          <g key={idx}>
            <rect x={22 + idx * 18} y="81" width="9" height="4.5" fill="#D4C9B3" />
            <rect x={812 + idx * 18} y="81" width="9" height="4.5" fill="#D4C9B3" />
          </g>
        ))}

        {/* Engraved classical inscription */}
        <text
          x="560"
          y="99"
          textAnchor="middle"
          fill="#26392A"
          style={{
            fontFamily: 'var(--font-greek)',
            fontSize: '15.5px',
            fontWeight: 700,
            letterSpacing: '0.28em',
          }}
        >
          TECHNICAL LIBRARY
        </text>

        {/* Bottom architrave moulding sitting flush on pilasters & alcoves */}
        <rect
          x="4"
          y="107"
          width="1112"
          height="6"
          fill="#E2DAC8"
          stroke="#9A8D74"
          strokeWidth="1.25"
        />
      </svg>

      <LaurelSprig
        side="left"
        className="hidden sm:block absolute left-1/2 -translate-x-[34px] top-[27%] w-3.5 h-auto opacity-85"
      />
      <LaurelSprig
        side="right"
        className="hidden sm:block absolute left-1/2 translate-x-[20px] top-[27%] w-3.5 h-auto opacity-85"
      />
    </div>
  );
}

function LibraryPilaster() {
  return (
    <div
      aria-hidden="true"
      className="hidden sm:flex flex-col items-center w-7 md:w-9 shrink-0 select-none bg-[#EDE8DC] border-x border-[#ABA08A]"
    >
      <div className="w-full h-5 bg-gradient-to-b from-[#F4F0E7] to-[#DDD5C4] border-b border-[#ABA08A] flex items-center justify-around px-1">
        <span className="w-[1px] h-2.5 bg-[#B3A893]" />
        <span className="w-[1px] h-2.5 bg-[#B3A893]" />
        <span className="w-[1px] h-2.5 bg-[#B3A893]" />
      </div>

      <div
        className="w-full flex-1"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, transparent 0px, transparent 5px, rgba(135,126,108,0.28) 5px, rgba(135,126,108,0.28) 6px), linear-gradient(90deg, #CEC6B5 0%, #F7F4EC 38%, #EBE6DA 70%, #C6BEA9 100%)',
        }}
      />

      <div className="w-full h-5 bg-gradient-to-b from-[#E5DEC9] to-[#D2C9B5] border-t border-[#ABA08A]" />
    </div>
  );
}

function GreekBookend({ side }: { side: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 26 76"
      fill="none"
      aria-hidden="true"
      className={`hidden md:block w-[18px] h-[52px] shrink-0 select-none ${
        side === 'right' ? '-scale-x-100' : ''
      }`}
    >
      <path
        d="M2 75H24V69H12V10C12 5 8 2 3 2H2V75Z"
        fill="#DDD5C3"
        stroke="#9B8F78"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M5 12V68H9V12" stroke="#F4EFE4" strokeWidth="1.3" />
      <circle cx="7" cy="18" r="2.2" fill="#B8964A" />
      <rect x="4" y="69.5" width="18" height="3" fill="#C9BFAA" />
    </svg>
  );
}

function StoneShelfLedge() {
  return (
    <div aria-hidden="true" className="w-full select-none relative z-10">
      <div className="h-[5px] bg-gradient-to-r from-[#E6DFCE] via-[#FBF8F2] to-[#E6DFCE] border-y border-[#B4A993]" />
      <div className="h-[11px] bg-gradient-to-b from-[#DED6C4] to-[#C6BDA7] border-b border-[#9C917A] shadow-[0_7px_14px_-6px_rgba(32,27,18,0.34)]" />
    </div>
  );
}

function HardcoverBook({
  item,
  heightClass,
  widthClass,
}: {
  item: SkillEntry;
  heightClass: string;
  widthClass: string;
}) {
  const cloth = SKILL_CLOTH[item.name] ?? BOOK_CLOTHS.ivory;

  return (
    <div
      className={`group relative flex flex-col justify-end ${widthClass} transition-transform duration-200 ease-out hover:-translate-y-1 hover:z-10`}
    >
      {/* Visible stacked cream paper pages along top edge */}
      <div
        aria-hidden="true"
        className="w-[calc(100%-5px)] h-[5px] ml-[3px] rounded-t-[2px] border-x border-t border-[#C4B9A2]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(180deg, #FBF7EC 0px, #FBF7EC 1.5px, #E2D9C2 1.5px, #E2D9C2 2.5px)',
          transform: 'skewX(-18deg)',
          transformOrigin: 'bottom left',
        }}
      />

      {/* Unified cloth-bound hardcover — colorful logo stamped straight onto the book cover */}
      <div
        style={{
          backgroundColor: cloth.cover,
          borderColor: cloth.edge,
        }}
        className={`relative w-full ${heightClass} flex flex-col rounded-tl-[2px] rounded-tr-[3px] rounded-b-none border border-b sm:border-b-0 border-r-[2px] pl-[13px] pr-[6px] py-[7px] text-center shadow-[3px_2px_9px_-5px_rgba(32,27,18,0.3)] group-hover:shadow-[5px_8px_15px_-8px_rgba(32,27,18,0.34)] transition-shadow duration-200`}
      >
        {/* Rounded shaded left cloth spine */}
        <span
          aria-hidden="true"
          style={{
            backgroundColor: cloth.spine,
            backgroundImage:
              'linear-gradient(90deg, rgba(0,0,0,0.18) 0%, rgba(255,255,255,0.28) 38%, rgba(0,0,0,0.04) 76%, rgba(0,0,0,0.22) 100%)',
          }}
          className="absolute inset-y-0 left-0 w-[9px] rounded-tl-[1px] border-r border-black/15"
        />

        {/* Raised antique-gold spine bands */}
        <span
          aria-hidden="true"
          style={{ backgroundColor: cloth.gilt }}
          className="absolute top-[11px] left-[1px] w-[7px] h-[1.5px] opacity-80"
        />
        <span
          aria-hidden="true"
          style={{ backgroundColor: cloth.gilt }}
          className="absolute top-[16px] left-[1px] w-[7px] h-[1px] opacity-60"
        />
        <span
          aria-hidden="true"
          style={{ backgroundColor: cloth.gilt }}
          className="absolute bottom-[11px] left-[1px] w-[7px] h-[1.5px] opacity-80"
        />
        <span
          aria-hidden="true"
          style={{ backgroundColor: cloth.gilt }}
          className="absolute bottom-[16px] left-[1px] w-[7px] h-[1px] opacity-60"
        />

        {/* Subtle stamped gold-foil cover border directly on cloth */}
        <div
          style={{ borderColor: `${cloth.gilt}6E` }}
          className="flex-1 flex flex-col items-center justify-between border rounded-[2px] px-1.5 py-2"
        >
          {/* Top hairline flourish */}
          <span
            aria-hidden="true"
            style={{ backgroundColor: cloth.gilt }}
            className="w-5 h-[1px] opacity-70"
          />

          {/* Official colorful logo directly on the book cover */}
          <div className="my-auto flex flex-col items-center justify-center py-0.5">
            <div className="w-9 h-9 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
              <SkillBrandIcon name={item.name} className="w-8 h-8 drop-shadow-[0_1px_1.5px_rgba(24,20,14,0.12)]" />
            </div>

            <span
              style={{ color: cloth.ink }}
              className="mt-2 text-[10.5px] sm:text-[11px] font-bold leading-[1.2] tracking-[-0.015em] text-balance"
            >
              {item.name}
            </span>
          </div>

          {/* Bottom hairline flourish */}
          <span
            aria-hidden="true"
            style={{ backgroundColor: cloth.gilt }}
            className="w-6 h-[1.5px] opacity-75"
          />
        </div>
      </div>
    </div>
  );
}

function ShelfBay({
  group,
  tiers,
}: {
  group: SkillGroup;
  tiers: { items: SkillEntry[]; bookWidthClass: string }[];
}) {
  let runningIndex = 0;

  return (
    <div className="bg-[#E6DFCF]/75 shadow-[inset_0_10px_20px_-14px_rgba(38,32,21,0.3)]">
      {/* Shelf plaque label */}
      <div className="px-4 sm:px-6 pt-4 pb-2.5 flex items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-2 min-w-0">
          <h3 className="font-display text-[17px] sm:text-[19px] font-bold tracking-tight text-[#161814] whitespace-nowrap">
            <span className="font-greek italic text-[#2F4F35] mr-1.5 font-semibold">
              {group.numeral}.
            </span>
            {group.category}
          </h3>
          <span aria-hidden="true" className="text-[#9E947F] text-xs">
            ·
          </span>
          <span className="text-xs font-mono text-[#5B5548] tabular-nums whitespace-nowrap">
            {group.items.length} {group.items.length === 1 ? 'book' : 'books'}
          </span>
        </div>

        <p className="hidden md:block font-greek italic text-[14.5px] text-[#565043] truncate">
          {group.tagline}
        </p>
      </div>

      {/* Physical book tiers — standing tightly clustered between sculpted bookends */}
      <div className="space-y-4">
        {tiers.map((tier, tierIdx) => (
          <div key={tierIdx}>
            <div className="px-4 sm:px-6 flex items-end justify-center gap-x-2 flex-wrap sm:flex-nowrap gap-y-3">
              <GreekBookend side="left" />

              {tier.items.map((item) => {
                const heightClass =
                  BOOK_HEIGHTS[runningIndex % BOOK_HEIGHTS.length];
                runningIndex += 1;

                return (
                  <HardcoverBook
                    key={item.name}
                    item={item}
                    heightClass={heightClass}
                    widthClass={tier.bookWidthClass}
                  />
                );
              })}

              <GreekBookend side="right" />
            </div>
            <StoneShelfLedge />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillsSection() {
  const totalSkills = SKILL_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

  const getTiersForGroup = (group: SkillGroup) => {
    if (group.id === 'languages') {
      return [
        {
          items: group.items,
          bookWidthClass:
            'w-[calc(50%-4px)] sm:w-auto sm:flex-1 sm:min-w-0 sm:max-w-[116px]',
        },
      ];
    }
    if (group.id === 'core') {
      return [
        {
          items: group.items,
          bookWidthClass:
            'w-[calc(50%-4px)] sm:w-auto sm:flex-1 sm:min-w-0 sm:max-w-[138px]',
        },
      ];
    }
    if (group.id === 'ai-data' || group.id === 'systems-tools') {
      return [
        {
          items: group.items.slice(0, 5),
          bookWidthClass:
            'w-[calc(50%-4px)] sm:w-auto sm:flex-1 sm:min-w-0 sm:max-w-[126px]',
        },
        {
          items: group.items.slice(5, 10),
          bookWidthClass:
            'w-[calc(50%-4px)] sm:w-auto sm:flex-1 sm:min-w-0 sm:max-w-[126px]',
        },
      ];
    }
    return [
      {
        items: group.items,
        bookWidthClass:
          'w-[calc(50%-4px)] sm:w-auto sm:flex-1 sm:min-w-0 sm:max-w-[126px]',
      },
    ];
  };

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 bg-[#F6F2EA] border-y border-[#D2CAB9]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-7">
        {/* Clean corner section heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#161614]">
            <span className="font-greek italic text-[#2F4F35] mr-2 font-semibold">
              ε.
            </span>
            Skills
          </h2>
          <p className="text-[13px] sm:text-sm text-[#52504A]">
            {totalSkills} books across {SKILL_GROUPS.length} shelves
          </p>
        </div>

        {/* Classical Greek Library Bookcase */}
        <div className="w-full">
          <LibraryPediment />

          <div className="flex items-stretch border-x sm:border-x-0 border-[#ABA08A] bg-[#DFD7C6]">
            <LibraryPilaster />

            <div className="flex-1 min-w-0 flex flex-col divide-y divide-[#C4B9A3]">
              {SKILL_GROUPS.map((group) => (
                <ShelfBay
                  key={group.id}
                  group={group}
                  tiers={getTiersForGroup(group)}
                />
              ))}
            </div>

            <LibraryPilaster />
          </div>

          {/* Grounded stepped marble plinth base */}
          <div aria-hidden="true" className="select-none">
            <div className="h-3 bg-gradient-to-b from-[#EDE7D9] to-[#D9D0BC] border-x border-b border-[#9F947D]" />
            <div className="mx-[-4px] sm:mx-[-6px] h-3.5 bg-gradient-to-b from-[#E4DCCB] to-[#CEC5AF] border border-[#968A73] shadow-[0_8px_18px_-10px_rgba(32,27,18,0.28)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
