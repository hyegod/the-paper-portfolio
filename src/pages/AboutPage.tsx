import { useEffect, useRef, useState } from "react";
import { NewspaperNav } from "../components/NewspaperNav";
import { DragShowcase } from "../components/DragShowcase";
import { MarqueeCTA } from "../components/MarqueeCTA";
import { Footer } from "../components/Footer";
import { AWARDS_ACCORDION, MEDIA, PROFILE, PROJECTS, PUBLICATIONS } from "../data/portfolio";
import { useLenis } from "../lib/useLenis";
import { useEditorialMotion } from "../lib/useEditorialMotion";

export function AboutPage() {
  useLenis({ orientation: "vertical" });
  const mainRef = useRef<HTMLElement | null>(null);
  const [openAwardId, setOpenAwardId] = useState<string>(AWARDS_ACCORDION[0].id);

  useEditorialMotion(mainRef);

  useEffect(() => {
    document.title = `About : ${PROFILE.paperTitle}`;
  }, []);

  return (
    <div className="min-h-[100dvh]" style={{ backgroundColor: "var(--paper-base)" }}>
      <NewspaperNav mode="horizontal" />

      <main ref={mainRef} id="main-content" className="w-full overflow-x-clip">
        {/* Edge-filling ABOUT ME Banner */}
        <section className="pt-6 md:pt-8 safe-px">
          <div data-reveal="mask" className="masthead-banner w-full mb-6 md:mb-8">
            <h1
              className="w-full text-center font-display font-extrabold uppercase tracking-[-0.025em] leading-[0.86]"
              style={{ fontSize: "clamp(3rem, 18.2vw, 19.5rem)" }}
            >
              About Me
            </h1>
          </div>

          <p
            data-reveal="mask"
            className="font-editorial text-[clamp(1.75rem,4.7vw,4.6rem)] leading-[1.06] tracking-[-0.015em] max-w-[26ch]"
          >
            <span aria-hidden="true" className="inline-flex items-center gap-1.5 mr-3 align-middle -translate-y-0.5">
              {[0, 1, 2].map((i) => (
                <svg key={i} width="18" height="18" viewBox="0 0 18 18" className="w-[0.42em] h-[0.42em]">
                  <path d="M2 2 L16 16 M16 2 L2 16" stroke="currentColor" strokeWidth="3.2" strokeLinecap="square" />
                </svg>
              ))}
            </span>
            {PROFILE.bioLead}
          </p>
        </section>

        {/* Asymmetric Split: Profile Plate + Selected Awards Accordions */}
        <section
          aria-label="Selected recognition and discipline archive"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 py-12 md:py-16 relative mt-10 md:mt-14 safe-px"
        >
          <div
            data-reveal="rule"
            aria-hidden="true"
            className="absolute top-0 left-[var(--page-px)] right-[var(--page-px)] h-px"
            style={{ backgroundColor: "var(--rule-mid)" }}
          />
          <div
            className="lg:col-span-5 lg:pr-10 lg:border-r flex flex-col gap-6"
            style={{ borderColor: "var(--rule-mid)" }}
          >
            <div
              data-reveal="plate"
              data-parallax
              className="border border-[#1d1d1b] overflow-hidden aspect-[4/5] bg-[#7d6b5d]"
            >
              <img
                src={MEDIA.editorialTrophy}
                alt={`Editorial print profile of ${PROFILE.name}`}
                width={640}
                height={800}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <h2
                data-reveal="mask"
                className="font-display font-extrabold uppercase text-[clamp(2.8rem,5.4vw,5.4rem)] leading-[0.84]"
              >
                Selected
                <br />
                Awards!
              </h2>
              <p className="font-body text-sm md:text-base opacity-80 mt-3 max-w-[36ch]">
                All awards and speaking entries alongside are dummy specimen placeholders ready
                to be replaced with verified milestones.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-10 flex flex-col justify-start">
            <div className="divide-y divide-[var(--rule-strong)] border-y border-[var(--rule-strong)]">
              {AWARDS_ACCORDION.map((group) => {
                const isOpen = openAwardId === group.id;
                return (
                  <div key={group.id}>
                    <button
                      type="button"
                      data-cursor={isOpen ? "HIDE" : "OPEN"}
                      onClick={() => setOpenAwardId(isOpen ? "" : group.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 py-6 text-left group min-h-[64px]"
                    >
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span className="font-display font-extrabold uppercase text-[clamp(1.75rem,3.8vw,3.5rem)] leading-[0.88] group-hover:text-[#c03f13] transition-colors">
                          {group.title}
                        </span>
                        <span className="font-body text-sm opacity-70 shrink-0">
                          ({group.count})
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className="w-11 h-11 rounded-full border border-[#1d1d1b] flex items-center justify-center shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[#1d1d1b] group-hover:text-[#cdc6be]"
                        style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                      >
                        ↓
                      </span>
                    </button>

                    <div className="accordion-panel" data-open={isOpen} aria-hidden={!isOpen}>
                      <div>
                        <ul className="pb-6 space-y-3">
                          {group.entries.map((entry) => (
                            <li
                              key={entry.title}
                              className="flex flex-wrap items-baseline justify-between gap-2 pl-3 border-l-2 border-[#c03f13] font-body text-sm sm:text-base md:text-lg"
                            >
                              <span className="min-w-0">
                                {entry.title}{" "}
                                <span className="opacity-65">• {entry.project}</span>
                              </span>
                              <span className="font-display text-lg opacity-80 shrink-0">
                                {entry.year}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Publications & Talks Roll-Up Rows (wraps cleanly <640px) */}
        <section aria-label="Publications and talks specimen list" className="py-10 md:py-14 safe-px">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#1d1d1b] pb-3 mb-2">
            <h2
              data-reveal="mask"
              className="font-display font-extrabold uppercase text-[clamp(2rem,4vw,3.6rem)] leading-none"
            >
              Publications &amp; Talks
            </h2>
            <span className="font-body text-xs uppercase tracking-widest opacity-70">
              Specimen Index
            </span>
          </div>

          <div data-reveal="stagger" className="divide-y divide-[var(--rule-mid)]">
            {PUBLICATIONS.map((pub) => (
              <div
                key={pub.issue}
                data-stagger-item
                tabIndex={0}
                className="rollup-row flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 py-4 focus-visible:outline-2"
              >
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <span className="rollup-slot font-display font-extrabold text-lg sm:text-xl text-[#c03f13] w-7 shrink-0">
                    <span className="rollup-inner">
                      <span>{pub.issue}</span>
                      <span className="rollup-dup" aria-hidden="true">{pub.issue}</span>
                    </span>
                  </span>
                  <span className="rollup-slot font-editorial text-xl sm:text-2xl md:text-3xl min-w-0">
                    <span className="rollup-inner">
                      <span>{pub.title}</span>
                      <span className="rollup-dup" aria-hidden="true">{pub.title}</span>
                    </span>
                  </span>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 font-body text-xs sm:text-sm md:text-base opacity-80 pl-10 sm:pl-0">
                  <span>{pub.venue}</span>
                  <span className="font-display text-base sm:text-lg">{pub.year}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <DragShowcase
          projects={PROJECTS.slice(0, 6)}
          centerTitle="All Work!"
          centerSubtitle="Selected specimen case studies from the archive."
        />
        <MarqueeCTA />
        <Footer />
      </main>
    </div>
  );
}
