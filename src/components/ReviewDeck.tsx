import { useState } from "react";
import { TESTIMONIAL_CARDS } from "../data/portfolio";

const REST_TILTS = [-0.8, 0.55, -0.45, 0.7];

/**
 * Elevated 4-card overlapping broadsheet coupon deck.
 * Desktop (lg+): overlapping fan-out responding to hover, focus, AND click.
 * Tablet (md): balanced 2x2 coupon grid (zero clipping).
 * Phone (<md): clean stacked coupons.
 */
export function ReviewDeck() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section
      aria-label="Editorial specimen notes"
      className="w-full py-10 md:py-16 safe-px"
    >
      {/* Desktop (lg+): Overlapping fan-out deck */}
      <div
        data-reveal="stagger"
        className="hidden lg:flex items-stretch justify-between relative"
        onMouseLeave={() => setActiveIdx(null)}
      >
        {TESTIMONIAL_CARDS.map((card, i) => {
          const isActive = activeIdx === i;
          let shiftX = 0;
          if (activeIdx !== null) {
            if (i > activeIdx) shiftX = 21;
            else if (i < activeIdx) shiftX = -2;
          }
          const shiftY = isActive ? -10 : 0;
          const tilt = isActive ? 0 : REST_TILTS[i % REST_TILTS.length];
          const baseMarginLeft = i === 0 ? "0" : "-15%";

          return (
            <button
              key={card.id}
              type="button"
              data-stagger-item
              data-cursor="READ"
              onMouseEnter={() => setActiveIdx(i)}
              onFocus={() => setActiveIdx(i)}
              onClick={() => setActiveIdx(isActive ? null : i)}
              aria-expanded={isActive}
              className="text-left flex-none border-[2.5px] border-black p-2 transition-all duration-[820ms] ease-[cubic-bezier(0.16,1,0.3,1)] relative"
              style={{
                width: "36.5%",
                minHeight: "clamp(285px, 27vw, 390px)",
                marginLeft: baseMarginLeft,
                borderRadius: "var(--radius-card)",
                backgroundColor: isActive ? "var(--paper-deep)" : "var(--paper-base)",
                transform: `translate3d(${shiftX}%, ${shiftY}px, 0) rotate(${tilt}deg)`,
                zIndex: isActive ? 20 : i + 1,
                boxShadow: isActive ? "0 18px 40px rgba(29,29,27,0.22)" : "none",
              }}
            >
              <div className="h-full border border-dashed border-black/68 rounded-[8px] p-6 xl:p-7 flex flex-col justify-between gap-6">
                <div>
                  <span className="inline-block font-display text-xs uppercase tracking-[0.14em] px-2 py-0.5 border border-[#1d1d1b] mb-4">
                    {card.noteTag} 0{i + 1}
                  </span>
                  <p className="font-body text-[clamp(1.05rem,1.4vw,1.38rem)] leading-[1.36] ink-underline">
                    “{card.quote}”
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <div className="w-11 h-11 rounded-full border border-[#1d1d1b] flex items-center justify-center font-display font-extrabold text-sm bg-[var(--paper-tint)] shrink-0">
                    0{i + 1}
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-extrabold text-xl leading-none uppercase truncate">
                      {card.author}
                    </div>
                    <div className="font-body text-sm opacity-75 truncate mt-1">
                      {card.role}
                    </div>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Tablet (md) 2x2 grid & Phone (<md) 1-col stack */}
      <div data-reveal="stagger" className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        {TESTIMONIAL_CARDS.map((card, i) => (
          <article
            key={card.id}
            data-stagger-item
            className="border-[2px] border-black p-1.5 rounded-[12px] h-full"
            style={{ backgroundColor: "var(--paper-base)" }}
          >
            <div className="h-full border border-dashed border-black/68 rounded-[8px] p-5 flex flex-col justify-between gap-5">
              <div>
                <span className="inline-block font-display text-xs uppercase tracking-[0.12em] px-2 py-0.5 border border-[#1d1d1b] mb-3">
                  {card.noteTag} 0{i + 1}
                </span>
                <p className="font-body text-base leading-[1.45] ink-underline">
                  “{card.quote}”
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-[#1d1d1b] flex items-center justify-center font-display font-extrabold text-sm bg-[var(--paper-tint)] shrink-0">
                  0{i + 1}
                </div>
                <div className="min-w-0">
                  <div className="font-display font-extrabold text-lg leading-none uppercase truncate">
                    {card.author}
                  </div>
                  <div className="font-body text-xs opacity-75 mt-1 truncate">{card.role}</div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
