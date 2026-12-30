import { useEffect, useRef, useState } from "react";
import { NewspaperNav } from "../components/NewspaperNav";
import { PostageStamp } from "../components/PostageStamp";
import { ShowcaseReel } from "../components/ShowcaseReel";
import { DispatchBanner } from "../components/DispatchBanner";
import { Footer } from "../components/Footer";
import { AWARDS_ACCORDION, MEDIA, PROFILE, PROJECTS, PUBLICATIONS } from "../data/portfolio";
import { useLenis } from "../lib/useLenis";
import { useEditorialMotion } from "../lib/useEditorialMotion";

const STUDIO_FACTS = [
  { label: "Location", value: PROFILE.location },
  { label: "Practice", value: "Independent" },
  { label: "Edition", value: `Vol. ${PROFILE.editionDate}` },
];

export function AboutPage() {
  useLenis({ orientation: "vertical" });
  const mainRef = useRef<HTMLElement | null>(null);
  const [openAwardId, setOpenAwardId] = useState<string>(AWARDS_ACCORDION[0].id);

  useEditorialMotion(mainRef);

  useEffect(() => {
    document.title = `Studio : ${PROFILE.paperTitle}`;
  }, []);

  return (
    <div className="min-h-[100dvh]">
      <NewspaperNav />

      <main ref={mainRef} id="main-content" className="w-full overflow-x-clip">
        {/* Studio Profile Hero Split */}
        <section className="safe-px pt-6 md:pt-8 pb-10 md:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6 min-w-0">
              <div data-reveal="mask" className="masthead-banner w-full">
                <h1
                  className="w-full text-center font-display font-extrabold uppercase tracking-[-0.025em] leading-[0.9]"
                  style={{ fontSize: "clamp(2.4rem, 11.5vw, 9.6rem)" }}
                >
                  Studio Profile
                </h1>
              </div>

              <p
                data-reveal="mask"
                className="font-editorial text-[clamp(1.65rem,3.8vw,3.4rem)] leading-[1.09] tracking-[-0.015em]"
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

              <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-[var(--rule-mid)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--rule-faint)]">
                {STUDIO_FACTS.map((fact) => (
                  <div key={fact.label} className="py-3 sm:px-4 first:sm:pl-0">
                    <p className="font-display text-xs uppercase tracking-[0.12em] opacity-65">
                      {fact.label}
                    </p>
                    <p className="font-body text-base sm:text-lg mt-0.5">{fact.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="relative border border-[#1d1d1b] bg-[#7d6b5d] overflow-hidden aspect-[4/5]">
                <div data-reveal="plate" data-parallax className="w-full h-full">
                  <img
                    src={MEDIA.editorialTrophy}
                    alt={`Editorial print profile of ${PROFILE.name}`}
                    width={640}
                    height={800}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute bottom-3 right-3 w-16 sm:w-20">
                  <PostageStamp className="w-full" />
                </div>
              </div>
              <p className="font-body text-xs uppercase tracking-[0.1em] opacity-70">
                FIG. 02 · {PROFILE.name} · {PROFILE.location}
              </p>
            </div>
          </div>
        </section>

        {/* Core Disciplines + Recognition Accordions */}
        <section
          aria-label="Core disciplines and recognition"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 py-10 md:py-14 relative safe-px border-t"
          style={{ borderColor: "var(--rule-mid)" }}
        >
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-display font-extrabold uppercase text-xs tracking-[0.14em] text-[#c03f13] mb-2">
                Scope &amp; Practice
              </p>
              <h2
                data-reveal="mask"
                className="font-display font-extrabold uppercase text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.88]"
              >
                Core
                <br />
                Disciplines
              </h2>
            </div>

            <ul data-reveal="stagger" className="divide-y divide-[var(--rule-mid)] border-y border-[var(--rule-mid)]">
              {PROFILE.roles.map((role, idx) => (
                <li
                  key={role}
                  data-stagger-item
                  className="py-3.5 flex items-center justify-between gap-3"
                >
                  <span className="font-display font-extrabold uppercase text-xl sm:text-2xl leading-none">
                    {role.replace(/\.$/, "")}
                  </span>
                  <span className="font-body text-xs opacity-65 shrink-0">0{idx + 1}</span>
                </li>
              ))}
            </ul>

            <p className="font-body text-sm leading-[1.5] opacity-80">
              All recognition and publication entries alongside are dummy specimen placeholders
              ready to be replaced with verified milestones.
            </p>
          </div>

          <div className="lg:col-span-7">
            <h2
              data-reveal="mask"
              className="font-display font-extrabold uppercase text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[0.88] mb-5"
            >
              Selected Recognition
            </h2>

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
                      className="w-full flex items-center justify-between gap-3 py-5 text-left group min-h-[60px]"
                    >
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span className="font-display font-extrabold uppercase text-[clamp(1.6rem,3.6vw,3rem)] leading-[0.9] group-hover:text-[#c03f13] transition-colors">
                          {group.title}
                        </span>
                        <span className="font-body text-xs sm:text-sm opacity-70 shrink-0">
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
                        <ul className="pb-5 space-y-3">
                          {group.entries.map((entry) => (
                            <li
                              key={entry.title}
                              className="flex flex-wrap items-baseline justify-between gap-2 pl-3 border-l-2 border-[#c03f13] font-body text-sm sm:text-base"
                            >
                              <span className="min-w-0">
                                {entry.title}{" "}
                                <span className="opacity-65">· {entry.project}</span>
                              </span>
                              <span className="font-display text-base sm:text-lg opacity-80 shrink-0">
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

        {/* Publications & Talks (zero truncation on narrow phones, roll-up on sm+) */}
        <section aria-label="Publications and talks specimen list" className="py-10 md:py-14 safe-px border-t" style={{ borderColor: "var(--rule-mid)" }}>
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#1d1d1b] pb-3 mb-2">
            <h2
              data-reveal="mask"
              className="font-display font-extrabold uppercase text-[clamp(2rem,4vw,3.4rem)] leading-none"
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

        <ShowcaseReel projects={PROJECTS.slice(0, 6)} title="Selected Archive Plates" />
        <DispatchBanner />
        <Footer />
      </main>
    </div>
  );
}
