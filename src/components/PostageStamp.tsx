import { useRef } from "react";
import gsap from "gsap";

interface PostageStampProps {
  compact?: boolean;
  className?: string;
}

/** Authored vintage serrated postage stamp SVG with vermilion sunrise rays & tactile press bounce. */
export function PostageStamp({ compact = false, className = "" }: PostageStampProps) {
  const wrapRef = useRef<HTMLButtonElement | null>(null);

  if (compact) {
    return (
      <svg
        viewBox="0 0 80 96"
        className={className}
        width="32"
        height="38"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="76" height="92" fill="#e2dedb" stroke="#1d1d1b" strokeWidth="2" strokeDasharray="4 3" />
        <g transform="translate(40,48)" stroke="#c03f13" strokeWidth="3.2" strokeLinecap="round">
          <line x1="0" y1="0" x2="0" y2="-26" />
          <line x1="0" y1="0" x2="-15" y2="-22" />
          <line x1="0" y1="0" x2="15" y2="-22" />
          <line x1="0" y1="0" x2="-24" y2="-11" />
          <line x1="0" y1="0" x2="24" y2="-11" />
          <line x1="0" y1="0" x2="-28" y2="0" />
          <line x1="0" y1="0" x2="28" y2="0" />
        </g>
        <path d="M16 62 Q28 48 34 62 T52 58 Q60 56 64 60" fill="none" stroke="#1d1d1b" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }

  const handlePress = () => {
    const el = wrapRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      el,
      { scale: 0.91, rotate: -5 },
      { scale: 1, rotate: 0, duration: 0.58, ease: "elastic.out(1, 0.42)", overwrite: "auto" },
    );
  };

  return (
    <button
      ref={wrapRef}
      type="button"
      data-magnetic
      onClick={handlePress}
      className={`inline-block select-none bg-transparent border-0 p-0 transition-transform duration-500 ease-out hover:-rotate-2 ${className}`}
      style={{ filter: "drop-shadow(0 1px 0 rgba(29,29,27,0.12))" }}
      aria-label="Godlift Farrelio edition stamp 2026"
    >
      <svg viewBox="0 0 180 220" className="w-full h-auto block" role="img" aria-label="Godlift Farrelio stamp seal">
        <defs>
          <mask id="stamp-perf">
            <rect width="180" height="220" fill="white" />
            {Array.from({ length: 11 }).map((_, i) => (
              <circle key={`t-${i}`} cx={10 + i * 16} cy="0" r="4.5" fill="black" />
            ))}
            {Array.from({ length: 11 }).map((_, i) => (
              <circle key={`b-${i}`} cx={10 + i * 16} cy="220" r="4.5" fill="black" />
            ))}
            {Array.from({ length: 13 }).map((_, i) => (
              <circle key={`l-${i}`} cx="0" cy={14 + i * 16} r="4.5" fill="black" />
            ))}
            {Array.from({ length: 13 }).map((_, i) => (
              <circle key={`r-${i}`} cx="180" cy={14 + i * 16} r="4.5" fill="black" />
            ))}
          </mask>
        </defs>
        <rect width="180" height="220" fill="#dfd9d0" mask="url(#stamp-perf)" />
        <rect x="14" y="14" width="152" height="192" fill="none" stroke="#1d1d1b" strokeWidth="1" opacity="0.22" />
        {/* Vermilion sunburst */}
        <g transform="translate(90,98)" stroke="#c03f13" strokeWidth="3.2" strokeLinecap="butt">
          {Array.from({ length: 13 }).map((_, i) => {
            const angle = (-180 + i * 15) * (Math.PI / 180);
            return (
              <line
                key={i}
                x1={Math.cos(angle) * 6}
                y1={Math.sin(angle) * 6}
                x2={Math.cos(angle) * 58}
                y2={Math.sin(angle) * 58}
              />
            );
          })}
          <line x1="-60" y1="0" x2="60" y2="0" strokeWidth="2.5" />
        </g>
        {/* Minimal calligraphic flourish */}
        <path
          d="M36 126 C44 92, 52 94, 54 124 C56 100, 68 96, 72 124 C78 108, 86 112, 92 122 C102 118, 120 124, 144 121"
          fill="none"
          stroke="#1d1d1b"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <line x1="28" y1="156" x2="152" y2="156" stroke="#1d1d1b" strokeWidth="0.8" opacity="0.35" />
        <text x="90" y="150" textAnchor="middle" fill="#1d1d1b" fontSize="10" fontFamily="Newsreader, Georgia, serif" letterSpacing="0.8">
          GODLIFT FARRELIO
        </text>
        <line x1="28" y1="180" x2="152" y2="180" stroke="#1d1d1b" strokeWidth="0.8" opacity="0.35" />
        <text x="90" y="174" textAnchor="middle" fill="#1d1d1b" fontSize="10" fontFamily="Newsreader, Georgia, serif" letterSpacing="0.8">
          EDITION · 2026
        </text>
      </svg>
    </button>
  );
}
