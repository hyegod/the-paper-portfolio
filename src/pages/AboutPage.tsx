import { useEffect, useRef, useState } from "react";
import { NewspaperNav } from "../components/NewspaperNav";
import { PostageStamp } from "../components/PostageStamp";
import { AuthorSignature } from "../components/AuthorSignature";
import { FitTextLine } from "../components/FitTextLine";
import { DragShowcase } from "../components/DragShowcase";
import { MarqueeCTA } from "../components/MarqueeCTA";
import { Footer } from "../components/Footer";
import { useTransition } from "../context/TransitionContext";
import {
  ABOUT_STORY,
  AWARDS_ACCORDION,
  CAREER_TIMELINE,
  MEDIA,
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
  SERVICES_LIST,
  TOOLKIT_GROUPS,
} from "../data/portfolio";
import { useLenis } from "../lib/useLenis";
import { useEditorialMotion } from "../lib/useEditorialMotion";

export function AboutPage() {
  useLenis({ orientation: "vertical" });
  const { openContact, navigateWithCurtain } = useTransition();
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
        {/* Band 1: Edge-filling ABOUT ME Masthead + Editorial Story Spread */}
        <section aria-label="About Godlift Farrelio" className="pt-6 md:pt-8 safe-px">
          <div data-reveal="mask" className="masthead-banner w-full mb-6 md:mb-8">
            <h1
              className="w-full text-center font-display font-extrabold uppercase leading-[0.84] whitespace-nowrap"
              style={{
                fontSize: "clamp(3.2rem, 23vw, 23rem)",
                letterSpacing: "0.015em",
              }}
            >
              About Me
            </h1>
          </div>

          <p
            data-reveal="mask"
            className="font-editorial text-[clamp(1.65rem,4.4vw,4.35rem)] leading-[1.06] tracking-[-0.015em] max-w-[28ch]"
          >
            <span
              aria-hidden="true"
              className="inline-flex items-center gap-1.5 mr-3 align-middle -translate-y-0.5"
            >
              {[0, 1, 2].map((i) => (
                <svg
                  key={i}
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  className="w-[0.42em] h-[0.42em]"
                >
                  <path
                    d="M2 2 L16 16 M16 2 L2 16"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="square"
                  />
                </svg>
              ))}
            </span>
            {PROFILE.bioLead}
          </p>

          {/* Asymmetric 5/7 Editorial Bio Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 pt-8 md:pt-10 pb-8 md:pb-12 mt-6 md:mt-8 relative">
            <div
              data-reveal="rule"
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-px"
              style={{ backgroundColor: "var(--rule-mid)" }}
            />

            <div
              className="lg:col-span-5 lg:pr-10 lg:border-r flex flex-col gap-5"
              style={{ borderColor: "var(--rule-mid)" }}
            >
              <div
                data-reveal="plate"
                data-parallax
                className="plate-frame border border-[#1d1d1b] aspect-[4/5] bg-[#7d6b5d]"
              >
                <div className="plate-zoom">
                  <img
                    src={MEDIA.portraitMain}
                    alt={`Editorial portrait illustration of ${PROFILE.name}`}
                    width={640}
                    height={800}
                    fetchPriority="high"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <div className="min-w-0">
                  <p className="font-display font-extrabold uppercase text-2xl sm:text-3xl leading-[0.9]">
                    {PROFILE.name}
                  </p>
                  <p className="font-body text-xs sm:text-sm opacity-75 mt-1">
                    {PROFILE.location} · {PROFILE.editionLabel}
                  </p>
                </div>
                <PostageStamp className="w-20 sm:w-24 shrink-0" />
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-10 flex flex-col justify-between gap-8">
              <div>
                <h2
                  data-reveal="mask"
                  className="font-display font-extrabold uppercase text-[clamp(2.35rem,5.1vw,5.2rem)] leading-[0.86] mb-6"
                >
                  {ABOUT_STORY.headline}
                </h2>

                <div className="space-y-4">
                  {ABOUT_STORY.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={`font-body text-[clamp(1.02rem,1.35vw,1.28rem)] leading-[1.52] ${
                        idx === 0 ? "dropcap" : "opacity-90"
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <AuthorSignature className="py-2 md:py-4" />

              <div className="space-y-6">
                <dl
                  data-reveal="stagger"
                  className="grid grid-cols-1 sm:grid-cols-3 border-y border-[var(--rule-strong)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--rule-mid)]"
                >
                  {ABOUT_STORY.colophonFacts.map((fact) => (
                    <div key={fact.label} data-stagger-item className="py-4 sm:px-4 first:sm:pl-0 last:sm:pr-0">
                      <dt className="font-body text-[11px] uppercase tracking-[0.12em] opacity-70">
                        {fact.label}
                      </dt>
                      <dd className="font-editorial text-lg sm:text-xl leading-snug mt-1">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    data-cursor="WRITE"
                    onClick={() => openContact("About Page Dispatch")}
                    className="min-h-[48px] px-6 py-3 bg-[#1d1d1b] text-[#cdc6be] font-display font-extrabold uppercase text-xl tracking-wide border border-[#1d1d1b] hover:bg-[#c03f13] hover:border-[#c03f13] hover:text-white transition-colors"
                  >
                    Send Project Dispatch
                  </button>
                  <a
                    href="/work"
                    data-cursor="OPEN"
                    onClick={(e) => {
                      e.preventDefault();
                      void navigateWithCurtain("/work", { color: "#1d1d1b", horizontal: true });
                    }}
                    className="min-h-[48px] px-6 py-3 inline-flex items-center justify-center border border-[#1d1d1b] text-[#1d1d1b] font-display font-extrabold uppercase text-xl tracking-wide hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors"
                  >
                    View Selected Work
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Band 2: What I Do : Ruled 2x2 Broadsheet Capabilities Matrix */}
        <section aria-label="What I Do" className="py-8 md:py-12 relative safe-px">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 md:mb-10">
            <h2
              data-reveal="mask"
              className="font-display font-extrabold uppercase text-[clamp(2.8rem,6.5vw,6.4rem)] leading-[0.84]"
            >
              What I Do
            </h2>
            <p className="font-body text-xs sm:text-sm uppercase tracking-[0.1em] opacity-75 max-w-[34ch] sm:text-right">
              Four core disciplines bridging art direction and production code
            </p>
          </div>

          <div
            data-reveal="stagger"
            className="grid grid-cols-1 md:grid-cols-2 border-y border-[var(--rule-strong)]"
          >
            {SERVICES_LIST.map((service, idx) => {
              const isLeftDesktop = idx % 2 === 0;
              const isTopDesktop = idx < 2;
              const isLast = idx === SERVICES_LIST.length - 1;
              return (
                <article
                  key={service.index}
                  data-stagger-item
                  className={`group py-7 sm:py-8 md:p-8 flex flex-col justify-between gap-5 transition-colors hover:bg-[#1d1d1b]/[0.03] ${
                    !isLast ? "border-b" : ""
                  } ${isTopDesktop ? "md:border-b" : "md:border-b-0"} ${
                    isLeftDesktop ? "md:border-r md:pl-0" : "md:pr-0"
                  }`}
                  style={{ borderColor: "var(--rule-mid)" }}
                >
                  <div>
                    <div className="flex items-baseline gap-3 mb-3">
                      <span className="font-display font-extrabold text-xl sm:text-2xl text-[#c03f13] shrink-0">
                        {service.index}
                      </span>
                      <h3 className="font-display font-extrabold uppercase text-[clamp(1.75rem,3vw,2.75rem)] leading-[0.9] group-hover:text-[#c03f13] transition-colors">
                        {service.title}
                      </h3>
                    </div>
                    <p className="font-body text-sm sm:text-base leading-[1.55] opacity-90 max-w-[46ch]">
                      {service.summary}
                    </p>
                  </div>

                  <p className="font-body text-xs uppercase tracking-[0.09em] opacity-70 pt-1">
                    {service.scope.join(" · ")}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Band 3: Timeline : Sticky 4/8 Editorial Chronicle */}
        <section aria-label="Career timeline" className="py-8 md:py-12 relative safe-px">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0">
            <div
              className="lg:col-span-4 lg:pr-10 lg:border-r"
              style={{ borderColor: "var(--rule-mid)" }}
            >
              <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)] space-y-5">
                <div>
                  <p className="font-body text-xs uppercase tracking-[0.12em] text-[#c03f13] font-semibold mb-2">
                    Chronicle · 2022 : 2026
                  </p>
                  <h2
                    data-reveal="mask"
                    className="font-display font-extrabold uppercase text-[clamp(2.8rem,5.8vw,5.8rem)] leading-[0.84]"
                  >
                    Timeline
                  </h2>
                </div>
                <p className="font-body text-sm sm:text-base leading-[1.52] opacity-85 max-w-[34ch]">
                  A progression from print-inspired editorial typography into independent art
                  direction and creative front-end development.
                </p>
                <div
                  data-reveal="plate"
                  className="plate-frame border border-[#1d1d1b] aspect-[16/10] bg-[#7d6b5d]"
                >
                  <div className="plate-zoom">
                    <img
                      src={MEDIA.craftCollage}
                      alt="Studio drafting table with editorial grid studies"
                      width={640}
                      height={400}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <p className="font-body text-xs uppercase tracking-[0.08em] opacity-70">
                  Jakarta Practice · Print Grids to Interactive Web
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 lg:pl-10">
              <ol
                data-reveal="stagger"
                className="divide-y divide-[var(--rule-strong)] border-y border-[var(--rule-strong)]"
              >
                {CAREER_TIMELINE.map((entry) => (
                  <li
                    key={entry.period}
                    data-stagger-item
                    className="group py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                  >
                    <div className="sm:col-span-4 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display font-extrabold uppercase text-2xl sm:text-[1.85rem] leading-none">
                          {entry.period}
                        </span>
                        {entry.current && <span className="badge-new">Now</span>}
                      </div>
                      <p className="font-body text-xs uppercase tracking-[0.08em] opacity-75 mt-2">
                        {entry.place}
                      </p>
                    </div>

                    <div className="sm:col-span-8 min-w-0">
                      <h3 className="font-editorial text-[clamp(1.35rem,2.2vw,1.95rem)] leading-[1.12] normal-case tracking-normal font-normal group-hover:text-[#c03f13] transition-colors">
                        {entry.role}
                      </h3>
                      <p className="font-body text-sm sm:text-base leading-[1.52] opacity-90 mt-2.5">
                        {entry.summary}
                      </p>
                      <p className="font-body text-xs uppercase tracking-[0.08em] opacity-70 mt-3">
                        {entry.focus}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Band 4: Toolkit : Inverted Masthead Block + 4-Column Newspaper Classified Index */}
        <section aria-label="Toolkit and technologies" className="py-8 md:py-12 relative safe-px">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch mb-8 md:mb-10">
            <div data-reveal="mask" className="md:col-span-6 masthead-banner px-3 sm:px-6">
              <FitTextLine
                as="h2"
                className="font-display font-extrabold uppercase leading-[0.84] tracking-[0.015em]"
                maxSize={210}
              >
                Toolkit
              </FitTextLine>
            </div>

            <div className="md:col-span-6 flex flex-col justify-between gap-4 md:pl-4 py-1">
              <p className="font-editorial text-[clamp(1.35rem,2.4vw,2.15rem)] leading-[1.16] max-w-[30ch]">
                A focused craft stack chosen for typographic fidelity, responsive precision, and
                tactile front-end motion.
              </p>
              <p
                className="font-body text-xs uppercase tracking-[0.1em] opacity-75 pt-3 border-t"
                style={{ borderColor: "var(--rule-mid)" }}
              >
                Studio Instruments &amp; Engineering Stack · Edition {PROFILE.editionDate}
              </p>
            </div>
          </div>

          <div
            data-reveal="stagger"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[var(--rule-strong)]"
          >
            {TOOLKIT_GROUPS.map((group, idx) => (
              <div
                key={group.index}
                data-stagger-item
                className={`py-6 sm:p-6 ${
                  idx % 2 === 0 ? "sm:pl-0" : "sm:pr-0"
                } lg:px-6 ${idx === 0 ? "lg:pl-0" : ""} ${
                  idx === TOOLKIT_GROUPS.length - 1 ? "lg:pr-0" : ""
                } border-b border-[var(--rule-mid)] last:border-b-0 sm:[&:nth-child(odd)]:border-r sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0`}
              >
                <div className="flex items-baseline gap-2.5 pb-3 mb-3 border-b border-[#1d1d1b]">
                  <span className="font-display font-extrabold text-base text-[#c03f13] shrink-0">
                    {group.index}
                  </span>
                  <h3 className="font-display font-extrabold uppercase text-2xl leading-none">
                    {group.title}
                  </h3>
                </div>

                <ul className="divide-y divide-[var(--rule-faint)]">
                  {group.items.map((tool) => (
                    <li
                      key={tool.name}
                      className="flex items-baseline justify-between gap-3 py-2.5"
                    >
                      <span className="font-editorial text-lg leading-snug min-w-0">
                        {tool.name}
                      </span>
                      <span className="font-body text-xs opacity-70 shrink-0 text-right">
                        {tool.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Band 5: Selected Awards! Accordions */}
        <section
          aria-label="Selected recognition and discipline archive"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 py-8 md:py-12 relative safe-px"
        >
          <div
            className="lg:col-span-5 lg:pr-10 lg:border-r flex flex-col gap-6"
            style={{ borderColor: "var(--rule-mid)" }}
          >
            <div
              data-reveal="plate"
              data-parallax
              className="plate-frame border border-[#1d1d1b] aspect-[4/5] bg-[#7d6b5d]"
            >
              <div className="plate-zoom">
                <img
                  src={MEDIA.editorialTrophy}
                  alt={`Editorial print trophy sculpture for ${PROFILE.name}`}
                  width={640}
                  height={800}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
            <div>
              <h2 data-reveal="mask" className="font-display font-extrabold uppercase space-y-1">
                <FitTextLine className="font-display font-extrabold uppercase leading-[0.84] tracking-[-0.02em]">
                  Selected
                </FitTextLine>
                <FitTextLine className="font-display font-extrabold uppercase leading-[0.8] tracking-[-0.02em]">
                  Awards!
                </FitTextLine>
              </h2>
              <p className="font-body text-sm md:text-base opacity-80 mt-4 max-w-[36ch]">
                Curated specimen honours across art direction, creative engineering, and digital
                publishing craft.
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

        {/* Band 6: Publications & Talks Roll-Up Rows */}
        <section aria-label="Publications and talks specimen list" className="py-8 md:py-11 safe-px">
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
                      <span className="rollup-dup" aria-hidden="true">
                        {pub.issue}
                      </span>
                    </span>
                  </span>
                  <span className="rollup-slot font-editorial text-xl sm:text-2xl md:text-3xl min-w-0">
                    <span className="rollup-inner">
                      <span>{pub.title}</span>
                      <span className="rollup-dup" aria-hidden="true">
                        {pub.title}
                      </span>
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
