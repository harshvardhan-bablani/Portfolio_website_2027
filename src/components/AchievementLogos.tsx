export function ImcLogo({ className = 'h-8 w-auto' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center aspect-[2.35/1] overflow-hidden rounded-[3px] shadow-[0_1px_3px_rgba(0,0,0,0.16)] shrink-0 ${className}`}
    >
      <img
        src="/assets/aistudio/image_f5384354.png"
        alt="IMC Trading logo"
        className="w-full h-full object-cover object-center select-none"
        draggable={false}
      />
    </span>
  );
}

export function IcpcLogo({ className = 'h-7 w-auto' }: { className?: string }) {
  return (
    <img
      src="/assets/aistudio/image_846ea94f.png"
      alt="ICPC logo"
      className={`object-contain object-center select-none shrink-0 ${className}`}
      draggable={false}
    />
  );
}

export function HuaweiLogo({ className = 'h-8 w-auto' }: { className?: string }) {
  return (
    <img
      src="/assets/aistudio/image_5f4591f6.png"
      alt="Huawei logo"
      className={`object-contain object-center select-none shrink-0 ${className}`}
      draggable={false}
    />
  );
}

export function JaneStreetLogo({ className = 'h-8 w-auto' }: { className?: string }) {
  return (
    <img
      src="/assets/aistudio/jane_street_transparent.png"
      alt="Jane Street logo"
      className={`object-contain object-center select-none shrink-0 ${className}`}
      draggable={false}
    />
  );
}

export function IitBombayLogo({ className = 'h-8 w-auto' }: { className?: string }) {
  return (
    <img
      src="/assets/aistudio/image_32b07c69.png"
      alt="IIT Bombay logo"
      className={`object-contain object-center select-none shrink-0 ${className}`}
      draggable={false}
    />
  );
}

export function CodeforcesLogo({ className = 'h-5 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 28"
      fill="none"
      aria-label="Codeforces logo"
      className={`shrink-0 ${className}`}
    >
      <rect x="2" y="10" width="8" height="16" rx="1.8" fill="#F4BE1E" />
      <rect x="14" y="2" width="8" height="24" rx="1.8" fill="#1F8ACB" />
      <rect x="26" y="13" width="8" height="13" rx="1.8" fill="#B4181E" />
    </svg>
  );
}

export function AchievementBrandLockup({
  id,
  size = 'card',
}: {
  id: string;
  size?: 'arch' | 'pillar' | 'card' | 'plaque' | 'modal';
}) {
  if (id === 'icpc-huawei') {
    const icpcClass =
      size === 'modal'
        ? 'h-9 sm:h-10 w-auto'
        : size === 'plaque'
          ? 'h-7.5 sm:h-8 w-auto'
          : size === 'pillar'
            ? 'h-6 sm:h-7 lg:h-6 xl:h-7 w-auto'
            : size === 'arch'
              ? 'h-6 w-auto'
              : 'h-6.5 w-auto';
    const huaweiClass =
      size === 'modal'
        ? 'h-10 sm:h-11 w-auto'
        : size === 'plaque'
          ? 'h-9 sm:h-9.5 w-auto'
          : size === 'pillar'
            ? 'h-7 sm:h-8 lg:h-7 xl:h-8 w-auto'
            : size === 'arch'
              ? 'h-7 w-auto'
              : 'h-7.5 w-auto';

    return (
      <div className="inline-flex items-center justify-center gap-2 sm:gap-2.5">
        <IcpcLogo className={icpcClass} />
        <span
          aria-hidden="true"
          className="text-[11px] sm:text-[12px] font-semibold text-[#5A5447] leading-none select-none"
        >
          ×
        </span>
        <HuaweiLogo className={huaweiClass} />
      </div>
    );
  }

  if (id === 'npc-janestreet') {
    const janeClass =
      size === 'modal'
        ? 'h-9.5 sm:h-10.5 w-auto'
        : size === 'plaque'
          ? 'h-9 sm:h-10 w-auto'
          : size === 'pillar'
            ? 'h-7 sm:h-8 lg:h-7 xl:h-8 w-auto'
            : size === 'arch'
              ? 'h-7 w-auto'
              : 'h-7 sm:h-7.5 w-auto';
    const iitbClass =
      size === 'modal'
        ? 'h-9.5 sm:h-10.5 w-auto'
        : size === 'plaque'
          ? 'h-8.5 sm:h-9 w-auto'
          : size === 'pillar'
            ? 'h-6.5 sm:h-7 lg:h-6 xl:h-7 w-auto'
            : size === 'arch'
              ? 'h-6.5 w-auto'
              : 'h-7 w-auto';
    const labelClass =
      size === 'modal' || size === 'plaque'
        ? 'text-[9px] sm:text-[9.5px] font-achievement font-semibold tracking-[0.06em] text-[#2F4633] leading-none whitespace-nowrap'
        : 'text-[7.5px] sm:text-[8px] font-achievement font-semibold tracking-[0.05em] text-[#2F4633] leading-none whitespace-nowrap';

    return (
      <div className="inline-flex items-center justify-center gap-2 sm:gap-2.5">
        <JaneStreetLogo className={janeClass} />
        <span
          aria-hidden="true"
          className="text-[11px] sm:text-[12px] font-semibold text-[#5A5447] leading-none select-none"
        >
          ×
        </span>
        <div className="inline-flex flex-col items-center gap-0.5 shrink-0">
          <IitBombayLogo className={iitbClass} />
          <span className={labelClass}>IIT Bombay</span>
        </div>
      </div>
    );
  }

  return null;
}

export function AchievementLogo({
  id,
  className = 'h-7 w-auto',
}: {
  id: string;
  className?: string;
}) {
  if (id === 'imc-prosperity') return <ImcLogo className={className} />;
  if (id === 'icpc-huawei') return <IcpcLogo className={className} />;
  if (id === 'npc-janestreet' || id === 'advent-fpga') {
    return <JaneStreetLogo className={className} />;
  }
  if (id === 'codeforces-pupil') return <CodeforcesLogo className={className} />;
  return null;
}
