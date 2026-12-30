import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { TESTIMONIAL_CARDS } from "../data/portfolio";

/**
 * Original Editorial Press-Clipping Reader.
 * Zero overlapping card clipping on any screen size (320px through 1920px+).
 */
export function SpecimenNotes() {
  const [activeIdx, setActiveIdx] = useState(0);
  const quoteRef = useRef<HTMLDivElement | null>(null);
  const current = TESTIMONIAL_CARDS[activeIdx];

  useEffect(() => {
    const el = quoteRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      el,
      { opacity: 0.15, y: 12 },
      { opacity: 1, y: 0, duration: 0.42, ease: "expo.out", clearProps: "transform,opacity" },
    );
  }, [activeIdx]);

  const step = (dir: 1 | -1) =>
    setActiveIdx((prev) => (prev + dir + TESTIMONIAL_CARDS.length) % TESTIMONIAL_CARDS.length);

  return (
    <section
      aria-label="Editorial specimen notes"
      className="w-full py-10 md:py-16 safe-px border-t"
      style={{ borderColor: "var(--rule-mid)" }}
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <p className="font-body text-xs uppercase tracking-[0.14em] opacity-75 mb-1">
            Letters to the Desk
          </p>
          <h2
            data-reveal="mask"
            className="font-display font-extrabold uppercase text-[clamp(2.1rem,4.8vw,3.9rem)] leading-[0.88]"
          >
            Specimen Notes
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous note"
            className="w-11 h-11 border border-[#1d1d1b] flex items-center justify-center hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors font-display text-lg"
          >
            ←
          </button>
          <span className="font-display font-extrabold text-sm tracking-widest px-2">
            0{activeIdx + 1} / 0{TESTIMONIAL_CARDS.length}
          </span>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next note"
            className="w-11 h-11 border border-[#1d1d1b] flex items-center justify-center hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors font-display text-lg"
          >
            →
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        {/* Mobile 4-pill selector */}
        <div
          role="tablist"
          aria-label="Select specimen note"
          className="md:hidden grid grid-cols-4 gap-2"
        >
          {TESTIMONIAL_CARDS.map((card, i) => {
            const active = i === activeIdx;
            return (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIdx(i)}
                className="min-h-[44px] border font-display font-extrabold text-sm tracking-wider transition-colors"
                style={{
                  borderColor: "var(--ink-primary)",
                  backgroundColor: active ? "var(--ink-primary)" : "transparent",
                  color: active ? "var(--paper-base)" : "var(--ink-primary)",
                }}
              >
                0{i + 1}
              </button>
            );
          })}
        </div>

        {/* Tablet/Desktop numbered tab list */}
        <div
          role="tablist"
          aria-label="Select specimen note"
          className="hidden md:flex md:col-span-5 flex-col divide-y divide-[var(--rule-mid)] border-y border-[var(--rule-mid)]"
        >
          {TESTIMONIAL_CARDS.map((card, i) => {
            const active = i === activeIdx;
            return (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-cursor="READ"
                onClick={() => setActiveIdx(i)}
                className="flex items-center justify-between gap-3 py-4 px-4 text-left flex-1 transition-colors"
                style={{
                  backgroundColor: active ? "var(--paper-deep)" : "transparent",
                  borderLeft: active ? "4px solid var(--accent-vermilion)" : "4px solid transparent",
                }}
              >
                <div className="min-w-0">
                  <p className="font-display font-extrabold uppercase text-xl leading-none truncate">
                    {card.author}
                  </p>
                  <p className="font-body text-xs opacity-75 truncate mt-1">{card.role}</p>
                </div>
                <span className="font-display font-extrabold text-lg opacity-70 shrink-0">
                  0{i + 1}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Press Clipping Display */}
        <div className="md:col-span-7 double-rule-box p-5 sm:p-8 lg:p-10 bg-[var(--paper-tint)] flex flex-col justify-between min-h-[240px] sm:min-h-[280px]">
          <div ref={quoteRef} className="space-y-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-block font-display text-xs uppercase tracking-[0.14em] px-2.5 py-1 border border-[#1d1d1b]">
                {current.noteTag} 0{activeIdx + 1}
              </span>
              <span className="font-body text-xs opacity-65 uppercase tracking-widest">
                Editorial Proof
              </span>
            </div>

            <blockquote className="m-0 font-editorial text-[clamp(1.45rem,2.9vw,2.55rem)] leading-[1.2] tracking-[-0.01em]">
              “{current.quote}”
            </blockquote>
          </div>

          <div className="pt-6 mt-6 border-t border-[var(--rule-mid)] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-display font-extrabold uppercase text-xl leading-none truncate">
                {current.author}
              </p>
              <p className="font-body text-sm opacity-75 truncate mt-1">{current.role}</p>
            </div>
            <span
              aria-hidden="true"
              className="w-10 h-10 rounded-full border border-[#1d1d1b] flex items-center justify-center font-display font-extrabold text-sm shrink-0 bg-[var(--paper-base)]"
            >
              0{activeIdx + 1}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
