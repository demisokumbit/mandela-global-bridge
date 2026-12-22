import { useId, type SVGProps } from "react";

/** Golden rising-sun freedom emblem over an emerald & red horizon. */
export function SunEmblem({ className, animated = false }: { className?: string; animated?: boolean }) {
  const rays = Array.from({ length: 9 }, (_, i) => -80 + i * 20);
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <g className={animated ? "animate-sun-rise" : undefined}>
        <g className="fill-gold">
          {rays.map((deg) => (
            <path
              key={deg}
              d="M30.6 17 L33.4 17 L32.9 9 L31.1 9 Z"
              transform={`rotate(${deg} 32 40)`}
            />
          ))}
          <path d="M13 40 a19 19 0 0 1 38 0 z" />
        </g>
        <path d="M19 40 a13 13 0 0 1 26 0 z" className="fill-gold-soft" opacity="0.35" />
      </g>
      <rect x="5" y="42" width="54" height="4.5" rx="2.25" className="fill-emerald" />
      <rect x="12" y="49.5" width="40" height="4" rx="2" className="fill-flag-red" />
    </svg>
  );
}

/** Circular Ethiopia + UAE emblem framed in dark green and gold, with a flying plane. */
export function DualFlagEmblem({ className }: { className?: string }) {
  const clipId = useId();
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Ethiopia & UAE">
      <defs>
        <clipPath id={clipId}>
          <circle cx="60" cy="60" r="46" />
        </clipPath>
      </defs>
      <circle cx="60" cy="60" r="57" className="fill-brand-green" stroke="#d4af37" strokeWidth="3.5" />
      <circle cx="60" cy="60" r="50.5" fill="none" stroke="#d4af37" strokeWidth="1.5" />
      <g clipPath={`url(#${clipId})`}>
        {/* Ethiopia: left half */}
        <rect x="10" y="10" width="50" height="34" fill="#078930" />
        <rect x="10" y="44" width="50" height="32" fill="#fcdd09" />
        <rect x="10" y="76" width="50" height="34" fill="#da121a" />
        <circle cx="35" cy="60" r="13.5" fill="#0f47af" />
        <path
          d="M35 51.5l2.1 6.6h6.9l-5.6 4.1 2.1 6.6-5.5-4-5.5 4 2.1-6.6-5.6-4.1h6.9z"
          fill="#fcdd09"
        />
        {/* UAE: right half (red hoist band faces the center) */}
        <rect x="60" y="10" width="12" height="100" fill="#ce1126" />
        <rect x="72" y="10" width="38" height="33.3" fill="#00732f" />
        <rect x="72" y="43.3" width="38" height="33.4" fill="#ffffff" />
        <rect x="72" y="76.7" width="38" height="33.3" fill="#000000" />
        <rect x="59.25" y="10" width="1.5" height="100" fill="#d4af37" opacity="0.85" />
      </g>
      <g className="animate-emblem-plane">
        <g transform="translate(16 21) scale(3.5)">
          <path
            d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"
            fill="#ffffff"
            stroke="#d4af37"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  );
}

export function PassportIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <circle cx="12" cy="10" r="3.5" />
      <path d="M8.5 10h7M12 6.5c-1.2 1-1.2 6 0 7M12 6.5c1.2 1 1.2 6 0 7" />
      <path d="M8 17.5h8" />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}
