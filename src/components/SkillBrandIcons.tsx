import { useId } from 'react';

function PythonIcon({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`py-b-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#387EB8" />
          <stop offset="100%" stopColor="#366994" />
        </linearGradient>
        <linearGradient id={`py-y-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE052" />
          <stop offset="100%" stopColor="#FFC331" />
        </linearGradient>
      </defs>
      {/* Blue upper serpent */}
      <path
        d="M31.7 6C19.8 6 20.6 11.2 20.6 11.2V17.4H32.1V19.6H15.8C15.8 19.6 8 18.7 8 30.8C8 42.9 14.8 42.4 14.8 42.4H18.9V36.4C18.9 36.4 18.7 29.6 25.6 29.6H37C37 29.6 43.4 29.7 43.4 23.4V12.7C43.4 12.7 44.4 6 31.7 6ZM25.4 10.1C26.7 10.1 27.7 11.1 27.7 12.4C27.7 13.7 26.7 14.7 25.4 14.7C24.1 14.7 23.1 13.7 23.1 12.4C23.1 11.1 24.1 10.1 25.4 10.1Z"
        fill={`url(#py-b-${id})`}
      />
      {/* Yellow lower serpent */}
      <path
        d="M32.3 58C44.2 58 43.4 52.8 43.4 52.8V46.6H31.9V44.4H48.2C48.2 44.4 56 45.3 56 33.2C56 21.1 49.2 21.6 49.2 21.6H45.1V27.6C45.1 27.6 45.3 34.4 38.4 34.4H27C27 34.4 20.6 34.3 20.6 40.6V51.3C20.6 51.3 19.6 58 32.3 58ZM38.6 53.9C37.3 53.9 36.3 52.9 36.3 51.6C36.3 50.3 37.3 49.3 38.6 49.3C39.9 49.3 40.9 50.3 40.9 51.6C40.9 52.9 39.9 53.9 38.6 53.9Z"
        fill={`url(#py-y-${id})`}
      />
    </svg>
  );
}

function CppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M32 4L56 17.8V46.2L32 60L8 46.2V17.8L32 4Z"
        fill="#659AD2"
      />
      <path
        d="M32 32L56 17.8V46.2L32 60V32Z"
        fill="#004482"
      />
      <path
        d="M32 32L56 17.8L32 4L8 17.8L32 32Z"
        fill="#00599C"
      />
      {/* Stylized white C */}
      <path
        d="M36.5 23.2A12 12 0 1 0 36.5 40.8L32.6 36.4A6.4 6.4 0 1 1 32.6 27.6L36.5 23.2Z"
        fill="#FFFFFF"
      />
      {/* First + */}
      <path d="M40.8 28.6H43V31H45.4V33.2H43V35.6H40.8V33.2H38.4V31H40.8V28.6Z" fill="#FFFFFF" />
      {/* Second + */}
      <path d="M48.8 28.6H51V31H53.4V33.2H51V35.6H48.8V33.2H46.4V31H48.8V28.6Z" fill="#FFFFFF" />
    </svg>
  );
}

function CIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M32 4L56 17.8V46.2L32 60L8 46.2V17.8L32 4Z" fill="#A8B9CC" />
      <path d="M32 32L56 17.8V46.2L32 60V32Z" fill="#283593" />
      <path d="M32 32L56 17.8L32 4L8 17.8L32 32Z" fill="#3949AB" />
      <path
        d="M42.8 21.8A15.2 15.2 0 1 0 42.8 42.2L37.4 36.9A7.8 7.8 0 1 1 37.4 27.1L42.8 21.8Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function KotlinIcon({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`kt-${id}`} x1="6" y1="58" x2="58" y2="6" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7F52FF" />
          <stop offset="52%" stopColor="#C711E1" />
          <stop offset="100%" stopColor="#E44857" />
        </linearGradient>
      </defs>
      <path d="M8 8H56L32 32L56 56H8V8Z" fill={`url(#kt-${id})`} />
    </svg>
  );
}

function HardcamlIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* Warm silicon frame + orange OCaml core */}
      <rect x="13" y="13" width="38" height="38" rx="6" fill="#EC6813" />
      {/* Gold PCB pins */}
      <g fill="#D49A2A">
        <rect x="20" y="6" width="4" height="7" rx="1" />
        <rect x="30" y="6" width="4" height="7" rx="1" />
        <rect x="40" y="6" width="4" height="7" rx="1" />
        <rect x="20" y="51" width="4" height="7" rx="1" />
        <rect x="30" y="51" width="4" height="7" rx="1" />
        <rect x="40" y="51" width="4" height="7" rx="1" />
        <rect x="6" y="20" width="7" height="4" rx="1" />
        <rect x="6" y="30" width="7" height="4" rx="1" />
        <rect x="6" y="40" width="7" height="4" rx="1" />
        <rect x="51" y="20" width="7" height="4" rx="1" />
        <rect x="51" y="30" width="7" height="4" rx="1" />
        <rect x="51" y="40" width="7" height="4" rx="1" />
      </g>
      {/* Stylized white OCaml camel silhouette */}
      <path
        d="M21 43V34.5C21 31.8 22.8 30 24.8 30C26.3 30 27.2 27.5 28.4 27.5C29.8 27.5 30.8 30.2 32.3 30.2C33.8 30.2 34.8 27 36.2 27C37.6 27 38.6 29.8 40.2 29.8C41.8 29.8 42.4 25.4 43.2 24.4C44.2 23.2 46.2 23.5 46.6 24.6C46.8 25.3 45.6 26.2 44.8 26.8C43.9 28.8 43.6 32.4 42.2 34.6V43H39.4V37.2H36.6V43H33.8V36.4H29.4V43H26.6V37.2H23.8V43H21Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function HtmlIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M10 6H54L50 51L32 58L14 51L10 6Z" fill="#E34F26" />
      <path d="M32 10H50L46.7 48.2L32 53.9V10Z" fill="#EF652A" />
      <path
        d="M18.6 17H45.4L44.7 24H25.7L26.3 30.8H44.1L42.7 45.6L32 49L21.3 45.6L20.6 37.8H27.4L27.8 41.2L32 42.5L36.2 41.2L36.7 36.8H19.9L18.6 17Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function DsaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <line x1="32" y1="15" x2="16" y2="36" stroke="#2563EB" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="32" y1="15" x2="48" y2="36" stroke="#10B981" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="16" y1="36" x2="48" y2="36" stroke="#94A3B8" strokeWidth="2.8" strokeDasharray="4 4" />
      <line x1="16" y1="36" x2="12" y2="51" stroke="#3B82F6" strokeWidth="3.4" strokeLinecap="round" />
      <line x1="16" y1="36" x2="26" y2="51" stroke="#6366F1" strokeWidth="3.4" strokeLinecap="round" />
      <line x1="48" y1="36" x2="38" y2="51" stroke="#059669" strokeWidth="3.4" strokeLinecap="round" />
      <line x1="48" y1="36" x2="52" y2="51" stroke="#F59E0B" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="32" cy="14" r="7.5" fill="#1D4ED8" />
      <circle cx="16" cy="36" r="6" fill="#0EA5E9" />
      <circle cx="48" cy="36" r="6" fill="#10B981" />
      <circle cx="12" cy="51" r="4.5" fill="#6366F1" />
      <circle cx="26" cy="51" r="4.5" fill="#3B82F6" />
      <circle cx="38" cy="51" r="4.5" fill="#059669" />
      <circle cx="52" cy="51" r="4.5" fill="#F59E0B" />
    </svg>
  );
}

function OopIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* Top purple-indigo cube */}
      <polygon points="32,7 48,16 32,25 16,16" fill="#818CF8" />
      <polygon points="16,16 32,25 32,41 16,32" fill="#4F46E5" />
      <polygon points="48,16 32,25 32,41 48,32" fill="#3730A3" />
      {/* Left teal cube */}
      <polygon points="18,32 30,39 18,46 6,39" fill="#5EEAD4" />
      <polygon points="6,39 18,46 18,57 6,50" fill="#14B8A6" />
      <polygon points="30,39 18,46 18,57 30,50" fill="#0F766E" />
      {/* Right amber cube */}
      <polygon points="46,32 58,39 46,46 34,39" fill="#FCD34D" />
      <polygon points="34,39 46,46 46,57 34,50" fill="#F59E0B" />
      <polygon points="58,39 46,46 46,57 58,50" fill="#B45309" />
    </svg>
  );
}

function QuantIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="6" y="8" width="52" height="48" rx="8" fill="#0F2942" />
      {/* Subtle chart grid */}
      <line x1="12" y1="42" x2="52" y2="42" stroke="#244B6E" strokeWidth="1.5" />
      <line x1="12" y1="30" x2="52" y2="30" stroke="#244B6E" strokeWidth="1.5" />
      <line x1="12" y1="18" x2="52" y2="18" stroke="#244B6E" strokeWidth="1.5" />
      {/* Candlestick accents */}
      <rect x="16" y="34" width="5" height="10" rx="1" fill="#EF4444" />
      <line x1="18.5" y1="30" x2="18.5" y2="47" stroke="#EF4444" strokeWidth="1.8" />
      <rect x="26" y="25" width="5" height="14" rx="1" fill="#10B981" />
      <line x1="28.5" y1="21" x2="28.5" y2="42" stroke="#10B981" strokeWidth="1.8" />
      <rect x="36" y="28" width="5" height="8" rx="1" fill="#EF4444" />
      <line x1="38.5" y1="24" x2="38.5" y2="39" stroke="#EF4444" strokeWidth="1.8" />
      <rect x="45" y="16" width="5" height="16" rx="1" fill="#10B981" />
      <line x1="47.5" y1="13" x2="47.5" y2="35" stroke="#10B981" strokeWidth="1.8" />
      {/* Signal line */}
      <polyline
        points="14,44 26,33 36,36 50,18"
        fill="none"
        stroke="#FBBF24"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StatsIcon({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`st-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.22" />
        </linearGradient>
      </defs>
      {/* Axis */}
      <line x1="6" y1="50" x2="58" y2="50" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      {/* Gaussian bell curve area */}
      <path
        d="M8 50C18 50 22 14 32 14C42 14 46 50 56 50Z"
        fill={`url(#st-${id})`}
        stroke="#6D28D9"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Mean line */}
      <line x1="32" y1="14" x2="32" y2="50" stroke="#F59E0B" strokeWidth="2.6" strokeDasharray="4 3" />
      <circle cx="32" cy="14" r="3.6" fill="#F59E0B" />
    </svg>
  );
}

function NumPyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* Top cyan cube segments */}
      <polygon points="32,6 54,18.5 32,31 10,18.5" fill="#4DABCF" />
      <line x1="21" y1="12.2" x2="43" y2="24.8" stroke="#FFFFFF" strokeWidth="2.4" />
      <line x1="43" y1="12.2" x2="21" y2="24.8" stroke="#FFFFFF" strokeWidth="2.4" />
      {/* Right deep-blue segments */}
      <polygon points="54,18.5 54,45.5 32,58 32,31" fill="#4D77CF" />
      <line x1="32" y1="44.5" x2="54" y2="32" stroke="#FFFFFF" strokeWidth="2.4" />
      <line x1="43" y1="24.8" x2="43" y2="51.8" stroke="#FFFFFF" strokeWidth="2.4" />
      {/* Left dark-navy segments */}
      <polygon points="10,18.5 32,31 32,58 10,45.5" fill="#1F4E79" />
      <line x1="10" y1="32" x2="32" y2="44.5" stroke="#FFFFFF" strokeWidth="2.4" />
      <line x1="21" y1="24.8" x2="21" y2="51.8" stroke="#FFFFFF" strokeWidth="2.4" />
    </svg>
  );
}

function PandasIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="13" y="10" width="8" height="17" rx="1.5" fill="#150458" />
      <rect x="13" y="38" width="8" height="17" rx="1.5" fill="#150458" />
      <rect x="13" y="29.5" width="8" height="6" rx="1" fill="#FFCA00" />
      <rect x="27.5" y="16" width="8" height="40" rx="1.5" fill="#150458" />
      <rect x="42" y="8" width="8" height="17" rx="1.5" fill="#150458" />
      <rect x="42" y="36" width="8" height="17" rx="1.5" fill="#150458" />
      <rect x="42" y="27.5" width="8" height="6" rx="1" fill="#E70488" />
    </svg>
  );
}

function LangChainIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="6" y="6" width="52" height="52" rx="12" fill="#1C3C3C" />
      {/* Interlocking bright emerald chain links */}
      <rect
        x="15"
        y="25"
        width="20"
        height="14"
        rx="7"
        transform="rotate(-35 25 32)"
        fill="none"
        stroke="#4ADE80"
        strokeWidth="4.6"
      />
      <rect
        x="29"
        y="25"
        width="20"
        height="14"
        rx="7"
        transform="rotate(-35 39 32)"
        fill="none"
        stroke="#34D399"
        strokeWidth="4.6"
      />
    </svg>
  );
}

function ChromaDbIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* Overlapping colorful Chroma wave circles */}
      <circle cx="24" cy="24" r="14" fill="#FF6464" fillOpacity="0.9" />
      <circle cx="40" cy="24" r="14" fill="#FFCE2B" fillOpacity="0.9" />
      <circle cx="32" cy="39" r="15" fill="#3275F6" fillOpacity="0.92" />
      <circle cx="32" cy="29" r="6" fill="#FFFFFF" fillOpacity="0.92" />
    </svg>
  );
}

function PydanticIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <polygon points="32,4 56,18 56,46 32,60 8,46 8,18" fill="#E92063" />
      <polygon points="32,12 49,22 49,42 32,52 15,42 15,22" fill="none" stroke="#FFFFFF" strokeWidth="2.8" />
      <path d="M23 33L29.5 39.5L42.5 25.5" fill="none" stroke="#FFFFFF" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function OllamaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* Minimal iconic white llama head with crisp dark ink outline */}
      <path
        d="M21 25C19 16 20 8 24 8C27 8 28 15 28 20H36C36 15 37 8 40 8C44 8 45 16 43 25C49 28 52 34 52 42C52 51 43 56 32 56C21 56 12 51 12 42C12 34 15 28 21 25Z"
        fill="#FFFFFF"
        stroke="#18181B"
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
      {/* Eyes */}
      <circle cx="24" cy="34" r="2.8" fill="#18181B" />
      <circle cx="40" cy="34" r="2.8" fill="#18181B" />
      {/* Friendly snout */}
      <ellipse cx="32" cy="43" rx="8" ry="6" fill="#F4F4F5" stroke="#18181B" strokeWidth="2.4" />
      <path d="M29 42.5Q32 45.5 35 42.5" fill="none" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="32" cy="40.5" r="1.6" fill="#18181B" />
    </svg>
  );
}

function HuggingFaceIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="31" r="22" fill="#FFD21E" stroke="#F59E0B" strokeWidth="2.2" />
      {/* Rosy cheeks */}
      <circle cx="20" cy="33" r="4" fill="#FF9D0B" opacity="0.72" />
      <circle cx="44" cy="33" r="4" fill="#FF9D0B" opacity="0.72" />
      {/* Smiling eyes */}
      <path d="M21 25C22.5 22.5 25.5 22.5 27 25" fill="none" stroke="#1E1E1E" strokeWidth="3" strokeLinecap="round" />
      <path d="M37 25C38.5 22.5 41.5 22.5 43 25" fill="none" stroke="#1E1E1E" strokeWidth="3" strokeLinecap="round" />
      {/* Open happy mouth */}
      <path d="M23 32C24 41 40 41 41 32Z" fill="#6E2E14" />
      <path d="M27 37.5C29.5 35.5 34.5 35.5 37 37.5C35.5 40 28.5 40 27 37.5Z" fill="#EF4444" />
      {/* Hugging hands */}
      <path d="M10 40C10 35 15 35 17 40L21 48C17 51 11 49 10 44V40Z" fill="#FFD21E" stroke="#1E1E1E" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M54 40C54 35 49 35 47 40L43 48C47 51 53 49 54 44V40Z" fill="#FFD21E" stroke="#1E1E1E" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
}

function UnslothIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="26" fill="#0D9488" />
      {/* Warm sloth head */}
      <ellipse cx="32" cy="34" rx="18" ry="15" fill="#926C4E" />
      <ellipse cx="32" cy="35" rx="13.5" ry="11" fill="#F5E6D3" />
      {/* Signature dark sloth eye patches */}
      <ellipse cx="25" cy="33" rx="4.5" ry="3.2" transform="rotate(-14 25 33)" fill="#5C402C" />
      <ellipse cx="39" cy="33" rx="4.5" ry="3.2" transform="rotate(14 39 33)" fill="#5C402C" />
      <circle cx="25" cy="33" r="1.7" fill="#FFFFFF" />
      <circle cx="39" cy="33" r="1.7" fill="#FFFFFF" />
      {/* Nose & grin */}
      <ellipse cx="32" cy="38.5" rx="3" ry="2" fill="#3D2B1F" />
      <path d="M28 42Q32 45 36 42" fill="none" stroke="#3D2B1F" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function RagIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* Open teal/blue knowledge book */}
      <path d="M8 18C16 14 24 15 32 20V52C24 47 16 46 8 50V18Z" fill="#0284C7" />
      <path d="M56 18C48 14 40 15 32 20V52C40 47 48 46 56 50V18Z" fill="#0EA5E9" />
      {/* White page lines */}
      <path d="M14 26L25 28M14 34L25 36M14 42L25 44" stroke="#E0F2FE" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M50 26L39 28M50 34L39 36M50 42L39 44" stroke="#E0F2FE" strokeWidth="2.4" strokeLinecap="round" />
      {/* Golden search/retrieval magnifier above */}
      <circle cx="32" cy="14" r="6" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
      <circle cx="32" cy="14" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

function LlmApiIcon({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`llm-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>
      <path
        d="M12 10H52C55.3 10 58 12.7 58 16V40C58 43.3 55.3 46 52 46H26L14 56V46H12C8.7 46 6 43.3 6 40V16C6 12.7 8.7 10 12 10Z"
        fill={`url(#llm-${id})`}
      />
      {/* Crisp white code brackets + spark dot */}
      <path d="M24 21L17 28L24 35" fill="none" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40 21L47 28L40 35" fill="none" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="28" r="3.4" fill="#FDE047" />
    </svg>
  );
}

function LinuxIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* Tux dark body */}
      <ellipse cx="32" cy="36" rx="18" ry="20" fill="#1F2937" />
      <circle cx="32" cy="18" r="12" fill="#1F2937" />
      {/* Cream belly */}
      <ellipse cx="32" cy="39" rx="11.5" ry="13.5" fill="#FFFFFF" />
      {/* Eyes */}
      <ellipse cx="27.5" cy="17" rx="3.4" ry="4.4" fill="#FFFFFF" />
      <ellipse cx="36.5" cy="17" rx="3.4" ry="4.4" fill="#FFFFFF" />
      <circle cx="28.3" cy="17.8" r="1.9" fill="#111827" />
      <circle cx="35.7" cy="17.8" r="1.9" fill="#111827" />
      {/* Orange beak */}
      <path d="M25 22.5Q32 28.5 39 22.5Q32 19.5 25 22.5Z" fill="#F59E0B" />
      {/* Orange penguin feet */}
      <ellipse cx="22" cy="54" rx="7.5" ry="4" fill="#F59E0B" />
      <ellipse cx="42" cy="54" rx="7.5" ry="4" fill="#F59E0B" />
    </svg>
  );
}

function CMakeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* Blue left wedge */}
      <polygon points="32,6 6,56 34,34" fill="#064F8C" />
      {/* Red right wedge */}
      <polygon points="32,6 58,56 35,44" fill="#D1262D" />
      {/* Green bottom wedge */}
      <polygon points="6,56 58,56 26,42" fill="#39A845" />
      {/* Crisp white inner triangle */}
      <polygon points="32,30 25,44 37,45" fill="#FFFFFF" />
    </svg>
  );
}

function GccIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="26" fill="#1E3A8A" />
      <circle cx="32" cy="32" r="21" fill="#FBBF24" />
      <circle cx="32" cy="32" r="17" fill="#1E3A8A" />
      <text
        x="32"
        y="37"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontWeight="800"
        fontSize="14.5"
        letterSpacing="0.02em"
      >
        GCC
      </text>
    </svg>
  );
}

function ClangIcon({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`cl-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="52" height="52" rx="12" fill={`url(#cl-${id})`} />
      {/* Stylized white dragon wing / C */}
      <path
        d="M44 21C38 16 26 16 20 24C14 32 16 44 26 48C33 50 40 48 45 43L39 38C36 41 31 42 27 40C23 37 22 31 26 26C30 22 36 22 40 26L44 21Z"
        fill="#FFFFFF"
      />
      <path d="M40 27L50 20L46 31Z" fill="#38BDF8" />
    </svg>
  );
}

function GitIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect
        x="13"
        y="13"
        width="38"
        height="38"
        rx="6"
        transform="rotate(45 32 32)"
        fill="#F05032"
      />
      <line x1="23" y1="15" x2="32" y2="24" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="32" y1="24" x2="32" y2="41" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="32" y1="24" x2="42" y2="34" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="32" cy="24" r="4.2" fill="#FFFFFF" />
      <circle cx="32" cy="41" r="4.2" fill="#FFFFFF" />
      <circle cx="42" cy="34" r="4.2" fill="#FFFFFF" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        fill="#181717"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M32 6C17.6 6 6 17.6 6 32C6 43.5 13.5 53.3 23.8 56.7C25.1 56.9 25.6 56.1 25.6 55.4V50.4C18.3 52 16.8 47.3 16.8 47.3C15.6 44.3 13.9 43.5 13.9 43.5C11.5 41.9 14.1 41.9 14.1 41.9C16.7 42.1 18.1 44.6 18.1 44.6C20.4 48.6 24.2 47.4 25.7 46.7C25.9 45 26.6 43.8 27.4 43.2C21.6 42.5 15.5 40.3 15.5 30.3C15.5 27.4 16.5 25.1 18.2 23.3C17.9 22.6 17 19.9 18.4 16.3C18.4 16.3 20.6 15.6 25.6 19C27.7 18.4 29.9 18.1 32.1 18.1C34.3 18.1 36.5 18.4 38.6 19C43.6 15.6 45.8 16.3 45.8 16.3C47.2 19.9 46.3 22.6 46 23.3C47.7 25.1 48.7 27.4 48.7 30.3C48.7 40.3 42.6 42.5 36.8 43.1C37.8 43.9 38.6 45.5 38.6 47.9V55.4C38.6 56.1 39.1 56.9 40.4 56.7C50.6 53.3 58 43.5 58 32C58 17.6 46.4 6 32 6Z"
      />
    </svg>
  );
}

function GitHubActionsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="22" cy="22" r="14" fill="#2088FF" />
      <polygon points="18.5,15.5 29,22 18.5,28.5" fill="#FFFFFF" />
      <path d="M22 36V44C22 47.3 24.7 50 28 50H40" fill="none" stroke="#2088FF" strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="46" cy="50" r="6.5" fill="#2DA44E" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M36 22H46C49.3 22 52 24.7 52 28V31" fill="none" stroke="#79B8FF" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="52" cy="36" r="5" fill="#2088FF" />
    </svg>
  );
}

function FirebaseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* Main amber flame */}
      <path d="M16 47L23 9C23.4 7 26.2 6.8 27 8.8L33 22L16 47Z" fill="#FFA000" />
      {/* Dark orange middle flame */}
      <path d="M16 47L33 22L40 9.5C41 7.6 43.8 8 44.2 10.2L49 47L16 47Z" fill="#F57C00" />
      {/* Bright yellow front flame */}
      <path d="M16 47L39 24.5C40.6 23 43.2 23.8 43.6 26L49 47L32 57L16 47Z" fill="#FFCA28" />
    </svg>
  );
}

function RustIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="21" fill="none" stroke="#B7410E" strokeWidth="6" strokeDasharray="7 5" />
      <circle cx="32" cy="32" r="18" fill="#1F1D1B" />
      <circle cx="32" cy="32" r="15" fill="none" stroke="#D96B27" strokeWidth="1.8" />
      <text
        x="32"
        y="39"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Georgia, serif"
        fontWeight="700"
        fontSize="24"
      >
        R
      </text>
    </svg>
  );
}

function SqlIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <ellipse cx="32" cy="16" rx="20" ry="8" fill="#3B82F6" />
      <path d="M12 16V46C12 50.4 21 54 32 54C43 54 52 50.4 52 46V16" fill="#1D4ED8" />
      <ellipse cx="32" cy="16" rx="20" ry="8" fill="#60A5FA" />
      <path d="M12 28C12 32.4 21 36 32 36C43 36 52 32.4 52 28" fill="none" stroke="#DBEAFE" strokeWidth="2.4" />
      <path d="M12 38C12 42.4 21 46 32 46C43 46 52 42.4 52 38" fill="none" stroke="#DBEAFE" strokeWidth="2.4" />
    </svg>
  );
}

function LangGraphIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="6" y="6" width="52" height="52" rx="12" fill="#133A36" />
      <path d="M19 41L32 19L45 41" fill="none" stroke="#34D399" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M45 41C41 48 23 48 19 41" fill="none" stroke="#FBBF24" strokeWidth="2.8" strokeDasharray="4 3" strokeLinecap="round" />
      <circle cx="32" cy="19" r="5.5" fill="#4ADE80" />
      <circle cx="19" cy="41" r="5.5" fill="#2DD4BF" />
      <circle cx="45" cy="41" r="5.5" fill="#FBBF24" />
    </svg>
  );
}

function Bm25Icon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="8" y="10" width="48" height="44" rx="8" fill="#2B302C" />
      <rect x="16" y="21" width="32" height="5.5" rx="2.5" fill="#F59E0B" />
      <rect x="16" y="30" width="23" height="5.5" rx="2.5" fill="#EAB308" />
      <rect x="16" y="39" width="14" height="5.5" rx="2.5" fill="#9CA3AF" />
    </svg>
  );
}

function SentenceTransformersIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="24" fill="#1E3A5F" />
      <line x1="18" y1="22" x2="46" y2="22" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />
      <line x1="18" y1="32" x2="46" y2="32" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" />
      <line x1="18" y1="42" x2="46" y2="42" stroke="#6EE7B7" strokeWidth="3" strokeLinecap="round" />
      <circle cx="24" cy="22" r="4.2" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1.5" />
      <circle cx="38" cy="32" r="4.2" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
      <circle cx="28" cy="42" r="4.2" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
    </svg>
  );
}

function PostgresIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="25" fill="#336791" />
      <path
        d="M21 25C21 17 26.5 13 33.5 13C40.5 13 46 18 46 25.5C46 31.5 43.2 35.5 39 37.5V48C39 50 37 51.5 35 50.5L32 48.5V35.5C29 36.2 25.5 35.5 23.2 33.5C21.8 32 21 29 21 25Z"
        fill="#FFFFFF"
      />
      <path d="M21.5 22C17.5 22 15 26 16.2 30.5C17.2 34 20 35 22.8 34" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="38.5" cy="24.5" r="2.2" fill="#336791" />
    </svg>
  );
}

function SqliteIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="10" y="10" width="44" height="44" rx="10" fill="#003B57" />
      <path
        d="M44 14C34 19 25 31 20 49C26 42 35 37 45 34C40 31 38 28 44 14Z"
        fill="#64B5F6"
      />
      <path d="M42 16C34 24 27 36 21 49" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function FastApiIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="25" fill="#009688" />
      <polygon points="34,12 18,35 31,35 29,52 46,29 33,29" fill="#FFFFFF" />
    </svg>
  );
}

function StreamlitIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <polygon points="6,24 32,37 16,49" fill="#FF4B4B" />
      <polygon points="58,24 32,37 48,49" fill="#FF8F8F" />
      <polygon points="32,14 45,39 19,39" fill="#B91C1C" />
      <polygon points="32,16 32,39 45,39" fill="#FF4B4B" />
    </svg>
  );
}

function CompilersIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="25" fill="#1E3A8A" />
      <path d="M32 7A25 25 0 0 1 57 32H32V7Z" fill="#0EA5E9" />
      <circle cx="32" cy="32" r="19" fill="#FBBF24" />
      <circle cx="32" cy="32" r="14.5" fill="#1E293B" />
      <path d="M25 25L19 32L25 39M39 25L45 32L39 39" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="34" y1="24" x2="30" y2="40" stroke="#FBBF24" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

export function SkillBrandIcon({
  name,
  className = 'w-8 h-8',
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case 'C++ (C++17/20)':
      return <CppIcon className={className} />;
    case 'C':
      return <CIcon className={className} />;
    case 'Rust':
      return <RustIcon className={className} />;
    case 'Python':
      return <PythonIcon className={className} />;
    case 'Kotlin':
      return <KotlinIcon className={className} />;
    case 'Hardcaml (OCaml)':
      return <HardcamlIcon className={className} />;
    case 'SQL':
      return <SqlIcon className={className} />;
    case 'HTML':
      return <HtmlIcon className={className} />;
    case 'Data Structures & Algorithms':
      return <DsaIcon className={className} />;
    case 'Object-Oriented Programming (OOP)':
      return <OopIcon className={className} />;
    case 'Quantitative Modeling':
      return <QuantIcon className={className} />;
    case 'Statistical Inference':
      return <StatsIcon className={className} />;
    case 'NumPy':
      return <NumPyIcon className={className} />;
    case 'pandas':
      return <PandasIcon className={className} />;
    case 'LangGraph':
      return <LangGraphIcon className={className} />;
    case 'LangChain':
      return <LangChainIcon className={className} />;
    case 'ChromaDB':
      return <ChromaDbIcon className={className} />;
    case 'BM25':
      return <Bm25Icon className={className} />;
    case 'sentence-transformers':
      return <SentenceTransformersIcon className={className} />;
    case 'Pydantic':
      return <PydanticIcon className={className} />;
    case 'Ollama':
      return <OllamaIcon className={className} />;
    case 'Hugging Face':
      return <HuggingFaceIcon className={className} />;
    case 'Unsloth':
      return <UnslothIcon className={className} />;
    case 'RAG':
      return <RagIcon className={className} />;
    case 'LLM APIs':
      return <LlmApiIcon className={className} />;
    case 'PostgreSQL':
      return <PostgresIcon className={className} />;
    case 'SQLite':
      return <SqliteIcon className={className} />;
    case 'FastAPI':
      return <FastApiIcon className={className} />;
    case 'Streamlit':
      return <StreamlitIcon className={className} />;
    case 'Linux':
      return <LinuxIcon className={className} />;
    case 'CMake':
      return <CMakeIcon className={className} />;
    case 'GCC & Clang':
      return <CompilersIcon className={className} />;
    case 'GCC':
      return <GccIcon className={className} />;
    case 'Clang':
      return <ClangIcon className={className} />;
    case 'Git':
      return <GitIcon className={className} />;
    case 'GitHub':
      return <GitHubIcon className={className} />;
    case 'GitHub Actions':
    case 'GitHub Actions (CI/CD)':
      return <GitHubActionsIcon className={className} />;
    case 'Firebase':
    case 'Firebase (Auth, Firestore, Hosting)':
      return <FirebaseIcon className={className} />;
    default:
      return <PythonIcon className={className} />;
  }
}
