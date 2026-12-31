import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface AuthorSignatureProps {
  className?: string;
}

/**
 * Hand-authored calligraphic fountain-pen signature for Godlift Farrelio.
 * Draws smoothly on scroll via stroke-dashoffset (and replays on click),
 * honoring prefers-reduced-motion immediately.
 */
export function AuthorSignature({ className = "" }: AuthorSignatureProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const playDraw = useCallback(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const paths = Array.from(svg.querySelectorAll<SVGPathElement>("[data-sig-stroke]"));
    if (!paths.length) return;

    tlRef.current?.kill();
    const tl = gsap.timeline();

    paths.forEach((path) => {
      const length = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
        opacity: 1,
      });
    });

    // Choreographed pen cadence: G + odlift -> t-bar/i-dot -> F -> arrelio -> dot -> underline flourish
    const durations = [0.72, 0.16, 0.1, 0.34, 0.22, 0.16, 0.72, 0.08, 0.42];
    const overlaps = ["0", "-=0.04", "-=0.02", "+=0.05", "-=0.06", "-=0.04", "-=0.04", "-=0.02", "+=0.04"];

    paths.forEach((path, idx) => {
      tl.to(
        path,
        {
          strokeDashoffset: 0,
          duration: durations[idx] ?? 0.35,
          ease: idx === paths.length - 1 ? "power2.out" : "power1.inOut",
        },
        overlaps[idx] ?? ">",
      );
    });

    tlRef.current = tl;
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    const svg = svgRef.current;
    if (!wrap || !svg) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const paths = Array.from(svg.querySelectorAll<SVGPathElement>("[data-sig-stroke]"));
    paths.forEach((path) => {
      const length = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });
    });

    const trigger = ScrollTrigger.create({
      trigger: wrap,
      start: "top 90%",
      once: true,
      onEnter: () => playDraw(),
    });

    // If already in view on load, draw immediately
    const rect = wrap.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      playDraw();
    }

    return () => {
      trigger.kill();
      tlRef.current?.kill();
    };
  }, [playDraw]);

  return (
    <div ref={wrapRef} className={`flex flex-col items-start sm:items-end ${className}`}>
      <button
        type="button"
        onClick={playDraw}
        data-cursor="SIGN"
        aria-label={`Replay handwritten signature of ${PROFILE.name}`}
        className="group text-left sm:text-right bg-transparent border-0 p-2 -m-2 min-h-[44px] focus-visible:outline-2"
      >
        <svg
          ref={svgRef}
          viewBox="0 0 460 146"
          className="w-[min(100%,370px)] sm:w-[390px] xl:w-[430px] h-auto block text-[#1d1d1b] transition-opacity duration-300 group-hover:opacity-85"
          fill="none"
          role="img"
          aria-label={`Handwritten calligraphic signature of ${PROFILE.name}`}
        >
          {/* 1. Expressive Capital G flowing directly into cursive "odlift" */}
          <path
            data-sig-stroke
            d="M 86 30 C 66 10, 26 24, 22 64 C 19 96, 46 108, 68 88 C 79 78, 76 66, 58 70 C 76 66, 82 88, 71 118 C 65 134, 50 132, 54 116 C 58 100, 74 88, 92 84 C 98 74, 110 74, 108 86 C 106 95, 93 95, 94 86 C 95 79, 106 79, 115 84 C 118 75, 130 74, 128 86 C 126 94, 114 94, 116 84 C 121 68, 133 44, 138 30 C 133 52, 126 76, 129 89 C 134 89, 144 64, 152 34 C 155 24, 149 26, 146 38 C 141 58, 138 80, 142 90 C 146 92, 152 82, 155 75 C 153 84, 154 91, 160 88 C 166 84, 174 56, 180 34 C 183 24, 176 26, 173 40 C 168 64, 164 96, 160 116 C 157 126, 165 118, 168 96 C 171 84, 180 80, 186 76 C 190 64, 195 48, 197 42 C 193 58, 189 78, 192 88 C 195 92, 203 86, 208 80"
            stroke="currentColor"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 2. Cursive crossbar across f & t */}
          <path
            data-sig-stroke
            d="M 164 62 C 178 58, 194 55, 210 53"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* 3. Delicate ink dot over i in Godlift */}
          <path
            data-sig-stroke
            d="M 157 62 C 159 60, 161 61, 159 63"
            stroke="currentColor"
            strokeWidth="2.9"
            strokeLinecap="round"
          />

          {/* 4. Monumental slanted Capital F stem */}
          <path
            data-sig-stroke
            d="M 254 28 C 246 56, 232 98, 220 124 C 216 132, 208 130, 212 120"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 5. Sweeping top serif flourish of F */}
          <path
            data-sig-stroke
            d="M 220 38 C 238 20, 276 16, 304 22 C 294 28, 280 30, 268 30"
            stroke="currentColor"
            strokeWidth="2.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 6. Crisp mid crossbar of F */}
          <path
            data-sig-stroke
            d="M 228 68 C 244 64, 264 61, 280 59"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* 7. Flowing cursive "arrelio" with confident sweeping exit tail */}
          <path
            data-sig-stroke
            d="M 256 84 C 262 74, 274 74, 272 86 C 270 95, 256 94, 258 84 C 264 80, 272 80, 274 88 C 278 90, 284 78, 288 73 C 290 78, 290 86, 294 88 C 298 88, 304 78, 308 73 C 310 78, 310 86, 314 88 C 320 88, 330 78, 328 73 C 324 70, 318 82, 322 89 C 328 92, 338 80, 346 58 C 352 42, 357 28, 354 28 C 349 30, 340 66, 342 88 C 345 92, 354 84, 358 75 C 356 84, 358 91, 364 88 C 370 84, 376 74, 386 75 C 392 76, 392 88, 382 90 C 374 91, 372 82, 378 78 C 386 76, 404 78, 438 68"
            stroke="currentColor"
            strokeWidth="2.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 8. Ink dot over i in Farrelio */}
          <path
            data-sig-stroke
            d="M 361 62 C 363 60, 365 61, 363 63"
            stroke="currentColor"
            strokeWidth="2.9"
            strokeLinecap="round"
          />

          {/* 9. Expressive calligraphic underline flourish in vermilion ink */}
          <path
            data-sig-stroke
            d="M 122 124 C 204 111, 316 105, 424 109 C 402 115, 374 119, 344 121"
            stroke="#c03f13"
            strokeWidth="2.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div
        className="mt-1 pt-2 border-t flex items-center justify-between gap-6 w-[min(100%,370px)] sm:w-[390px] xl:w-[430px]"
        style={{ borderColor: "var(--rule-faint)" }}
      >
        <span className="font-body text-[11px] uppercase tracking-[0.12em] opacity-75">
          {PROFILE.name}
        </span>
        <span className="font-body text-[11px] uppercase tracking-[0.12em] text-[#c03f13]">
          Signed · {PROFILE.editionDate}
        </span>
      </div>
    </div>
  );
}
