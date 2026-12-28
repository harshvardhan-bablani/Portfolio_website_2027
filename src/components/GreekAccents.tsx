import { motion, useReducedMotion } from 'motion/react';

export function OliveLaurelMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Minimal curved olive laurel crown */}
      <path
        d="M12.5 25.5C7.8 22.8 5.5 17.6 6.8 12.2C7.6 8.8 10 6.2 12.8 5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M19.5 25.5C24.2 22.8 26.5 17.6 25.2 12.2C24.4 8.8 22 6.2 19.2 5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Left olive leaves */}
      <path
        d="M8.5 21.5C6.2 20.4 5.2 18.6 5.8 17.2C7.4 17.6 8.8 19.2 8.5 21.5Z"
        fill="currentColor"
      />
      <path
        d="M7 16.2C4.8 14.8 4.4 12.8 5.3 11.6C6.8 12.4 7.7 14.2 7 16.2Z"
        fill="currentColor"
      />
      <path
        d="M8.2 10.8C6.6 9 6.8 7 8 6.2C9.2 7.4 9.5 9.2 8.2 10.8Z"
        fill="currentColor"
      />
      {/* Right olive leaves */}
      <path
        d="M23.5 21.5C25.8 20.4 26.8 18.6 26.2 17.2C24.6 17.6 23.2 19.2 23.5 21.5Z"
        fill="currentColor"
      />
      <path
        d="M25 16.2C27.2 14.8 27.6 12.8 26.7 11.6C25.2 12.4 24.3 14.2 25 16.2Z"
        fill="currentColor"
      />
      <path
        d="M23.8 10.8C25.4 9 25.2 7 24 6.2C22.8 7.4 22.5 9.2 23.8 10.8Z"
        fill="currentColor"
      />
      {/* Crossed stems */}
      <path
        d="M12.5 25.5L16 27.2L19.5 25.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GreekSunMark({ className = 'w-80 h-80' }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  const rays = Array.from({ length: 16 }, (_, i) => {
    const angleDeg = i * 22.5;
    const isPrimary = i % 2 === 0;
    const outerR = isPrimary ? 128 : 96;
    const innerR = 26;
    const halfBase = isPrimary ? 4.4 : 2.8;
    return { angleDeg, outerR, innerR, halfBase, isPrimary };
  });

  return (
    <div aria-hidden="true" className={`relative ${className}`}>
      {/* Static outer rings */}
      <svg viewBox="0 0 280 280" fill="none" className="w-full h-full">
        <circle
          cx="140"
          cy="140"
          r="134"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray="3 5"
          opacity="0.45"
        />
        <circle
          cx="140"
          cy="140"
          r="96"
          stroke="currentColor"
          strokeWidth="0.75"
          opacity="0.3"
        />
      </svg>

      {/* Rotating rays layer centered at exact 50% 50% */}
      <motion.svg
        viewBox="0 0 280 280"
        fill="none"
        className="absolute inset-0 w-full h-full"
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {rays.map((ray) => (
          <polygon
            key={ray.angleDeg}
            points={`140,${140 - ray.outerR} ${140 + ray.halfBase},${140 - ray.innerR} ${140 - ray.halfBase},${140 - ray.innerR}`}
            transform={`rotate(${ray.angleDeg} 140 140)`}
            stroke="currentColor"
            strokeWidth={ray.isPrimary ? '1.1' : '0.85'}
            fill="#EAB308"
            fillOpacity={ray.isPrimary ? '0.2' : '0.09'}
          />
        ))}
      </motion.svg>

      {/* Static concentric center rosette above rays */}
      <svg viewBox="0 0 280 280" fill="none" className="absolute inset-0 w-full h-full">
        <circle
          cx="140"
          cy="140"
          r="21"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="#F2F1EE"
        />
        <circle
          cx="140"
          cy="140"
          r="13"
          stroke="#CA8A04"
          strokeOpacity="0.7"
          strokeWidth="1"
          fill="#FACC15"
          fillOpacity="0.16"
        />
        <circle
          cx="140"
          cy="140"
          r="5.5"
          fill="#CA8A04"
          fillOpacity="0.75"
        />
      </svg>
    </div>
  );
}
