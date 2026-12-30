import { useEffect, useRef } from "react";
import gsap from "gsap";
import { NewspaperNav } from "../components/NewspaperNav";
import { InteractiveShowcase } from "../components/InteractiveShowcase";
import { PostageStamp } from "../components/PostageStamp";
import { ShowcaseReel } from "../components/ShowcaseReel";
import { SpecimenNotes } from "../components/SpecimenNotes";
import { DispatchBanner } from "../components/DispatchBanner";
import { Footer } from "../components/Footer";
import { useTransition } from "../context/TransitionContext";
import { EDITION_METRICS, MEDIA, PROFILE, PROJECTS } from "../data/portfolio";
import { useLenis } from "../lib/useLenis";
import { useEditorialMotion } from "../lib/useEditorialMotion";

let hasPlayedIntro = false;

const METHODOLOGY = [
  {
    step: "I.",
    title: "Editorial Grid",
    body: "Establish clear column hierarchy, generous paper margins, and calm typographic rhythm before ornament.",
  },
  {
    step: "II.",
    title: "Motion Choreography",
    body: "Direct scroll reveals, masked display transitions, and tactile WebGL cues that reinforce reading order.",
  },
  {
    step: "III.",
    title: "Tactile Engineering",
    body: "Deliver responsive interfaces tuned for 320px phones through wide desktops with strict accessibility.",
  },
];

export function HomePage() {
  useLenis({ orientation: "vertical" });
  const { navigateWithCurtain, openContact } = useTransition();
  const mainRef = useRef<HTMLElement | null>(null);

  useEditorialMotion(mainRef);

  useEffect(() => {
    document.title = `${PROFILE.name} : ${PROFILE.paperTitle}`;
  }, []);

  // Desktop first-visit broadsheet press arrival timeline (cleared cleanly on complete)
  useEffect(() => {
    const main = mainRef.current;
    if (!main || hasPlayedIntro) return;
    const isDesktop = window.innerWidth >= 768;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    hasPlayedIntro = true;
    if (!isDesktop || isReduced) return;

    const ctx = gsap.context(() => {
      const letters = main.querySelectorAll<HTMLElement>("[data-masthead-char]");
      const heroFeature = main.querySelector<HTMLElement>("[data-hero-feature]");

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      tl.fromTo(
        main,
        { scale: 0.96, y: 18, opacity: 0.92 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "expo.inOut",
          clearProps: "transform,opacity",
        },
      );

      if (letters.length) {
        tl.fromTo(
          letters,
          { yPercent: 112 },
          {
            yPercent: 0,
            duration: 0.74,
            stagger: 0.032,
            ease: "expo.out",
            clearProps: "transform",
          },
          "-=0.46",
        );
      }

      if (heroFeature) {
        tl.fromTo(
          heroFeature,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.62, clearProps: "transform,opacity" },
          "-=0.42",
        );
      }
    }, main);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-[100dvh]">
      <NewspaperNav />

      <main ref={mainRef} id="main-content" className="w-full overflow-x-clip">
        {/* Chapter 1: Front-Page Issue Ears, Inverted Masthead & Asymmetric Hero */}
        <section aria-label="Front page masthead and introduction" className="safe-px pt-4 sm:pt-6 pb-10 md:pb-14">
          {/* Broadsheet issue-ear row */}
          <div className="flex items-center justify-between gap-2 pb-2 mb-3 border-b border-[var(--rule-mid)] text-[10px] sm:text-xs font-display uppercase tracking-[0.12em]">
            <span className="truncate">Issue 01 · Specimen Edition</span>
            <span className="hidden sm:inline opacity-70">{PROFILE.location}</span>
            <span className="inline-flex items-center gap-1.5 shrink-0">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: "var(--accent-vermilion)" }}
              />
              Available {PROFILE.editionDate}
            </span>
          </div>

          {/* Full-bleed inverted masthead (fluid safe down to 320px) */}
          <div className="masthead-banner w-full mb-6 md:mb-8">
            <h1
              aria-label={PROFILE.masthead}
              className="w-full text-center font-display font-extrabold uppercase tracking-[-0.025em] leading-[0.88] flex justify-center overflow-hidden"
              style={{ fontSize: "clamp(2.85rem, 18.5vw, 19rem)" }}
            >
              {PROFILE.masthead.split("").map((char, idx) => (
                <span key={`${char}-${idx}`} aria-hidden="true" className="inline-block overflow-hidden">
                  <span data-masthead-char className="inline-block">
                    {char}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          {/* Original 2-column Asymmetric Hero Feature */}
          <div
            data-hero-feature
            className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-stretch"
          >
            {/* Left: Framed Hero Portrait + Caption Bar + Postage Seal */}
            <div className="md:col-span-7 flex flex-col">
              <div className="relative border border-[#1d1d1b] bg-[#7d6b5d] overflow-hidden aspect-[4/3]">
                <div data-parallax className="w-full h-full">
                  <img
                    src={MEDIA.portraitMain}
                    alt={`Editorial portrait illustration of ${PROFILE.name}`}
                    width={1024}
                    height={768}
                    fetchPriority="high"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="hidden sm:block absolute bottom-3 right-3 w-16 md:w-20 lg:w-24">
                  <PostageStamp className="w-full" />
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 text-[11px] font-display uppercase tracking-[0.12em] opacity-75">
                <span>FIG. 01 · {PROFILE.name}</span>
                <span>Frontispiece · {PROFILE.editionDate}</span>
              </div>
            </div>

            {/* Right: Manifesto Lead + Numbered Discipline Index + Dual CTAs */}
            <div className="md:col-span-5 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <p className="font-editorial text-[clamp(1.65rem,3.1vw,2.75rem)] leading-[1.1] tracking-[-0.015em]">
                  Independent design &amp; creative engineering crafting tactile editorial websites
                  for brands, studios, and publications.
                </p>

                <ul className="divide-y divide-[var(--rule-faint)] border-y border-[var(--rule-mid)]">
                  {PROFILE.roles.map((role, idx) => (
                    <li
                      key={role}
                      className="flex items-center justify-between gap-3 py-2.5 text-sm sm:text-base"
                    >
                      <span className="font-display font-extrabold uppercase tracking-[0.02em] text-lg sm:text-xl leading-none">
                        {role.replace(/\.$/, "")}
                      </span>
                      <span className="font-body text-xs opacity-60 shrink-0">
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3">
                <a
                  href="/work"
                  data-cursor="OPEN"
                  onClick={(e) => {
                    e.preventDefault();
                    void navigateWithCurtain("/work", { color: "#cdc6be", horizontal: true });
                  }}
                  className="flex-1 inline-flex items-center justify-between gap-2 px-5 py-3 min-h-[48px] bg-[#1d1d1b] text-[#cdc6be] font-display font-extrabold uppercase text-base tracking-[0.08em] hover:bg-[#c03f13] hover:text-white transition-colors"
                >
                  <span>Explore Archive</span>
                  <span aria-hidden="true">→</span>
                </a>
                <button
                  type="button"
                  data-cursor="WRITE"
                  onClick={() => openContact("New Project Inquiry")}
                  className="flex-1 inline-flex items-center justify-center px-5 py-3 min-h-[48px] border border-[#1d1d1b] font-display font-extrabold uppercase text-base tracking-[0.08em] hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors"
                >
                  Send Dispatch
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 2: Original Split-Ledger Folio Desk */}
        <InteractiveShowcase projects={PROJECTS.slice(0, 6)} />

        {/* Chapter 3: The Craft Column, Studio Method & Vertical Edition Ledger */}
        <section
          aria-label="Craft and methodology"
          className="w-full py-10 md:py-16 safe-px border-t"
          style={{ borderColor: "var(--rule-mid)" }}
        >
          <div data-reveal="mask" className="masthead-banner w-full mb-8 md:mb-10">
            <h2
              className="w-full text-center font-display font-extrabold uppercase tracking-[-0.025em] leading-[0.9]"
              style={{ fontSize: "clamp(2.3rem, 11vw, 9.5rem)" }}
            >
              Craft &amp; Method
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
            {/* Col 1: Portrait & Philosophy */}
            <div className="lg:col-span-4 space-y-5">
              <div
                data-reveal="plate"
                data-parallax
                className="border border-[#1d1d1b] overflow-hidden aspect-[4/5] bg-[#7d6b5d]"
              >
                <img
                  src={MEDIA.portraitSide}
                  alt="Editorial profile study wearing brass spectacles"
                  width={600}
                  height={750}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <p className="dropcap font-body text-base sm:text-lg leading-[1.52] opacity-90">
                Every build begins with calm grid proportions and legible typography before motion
                or interactive shaders are introduced. Technology stays quiet so the narrative
                remains unmistakably human.
              </p>
            </div>

            {/* Col 2: 3-Stage Numbered Methodology */}
            <div data-reveal="stagger" className="lg:col-span-4 space-y-6">
              <p className="font-display font-extrabold uppercase text-xs tracking-[0.14em] text-[#c03f13]">
                How Each Edition Is Built
              </p>
              {METHODOLOGY.map((item) => (
                <article
                  key={item.step}
                  data-stagger-item
                  className="relative pt-4 space-y-2"
                >
                  <div
                    data-reveal="rule"
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-px"
                    style={{ backgroundColor: "var(--rule-strong)" }}
                  />
                  <div className="flex items-baseline gap-3">
                    <span className="font-editorial text-2xl text-[#c03f13]">{item.step}</span>
                    <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl leading-[0.9]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="font-body text-sm sm:text-base leading-[1.52] opacity-85">
                    {item.body}
                  </p>
                </article>
              ))}

              <a
                href="/about"
                data-cursor="OPEN"
                onClick={(e) => {
                  e.preventDefault();
                  void navigateWithCurtain("/about", { color: "#1d1d1b" });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] border border-[#1d1d1b] font-display font-extrabold uppercase text-sm tracking-[0.1em] hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors mt-2"
              >
                <span>Read Studio Profile</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            {/* Col 3: Architectural Craft Plate + Vertical Archival Edition Ledger (320px collision-free) */}
            <div className="md:col-span-2 lg:col-span-4 space-y-6">
              <div
                data-reveal="plate"
                data-parallax
                className="border border-[#1d1d1b] overflow-hidden aspect-[16/10] bg-[#7d6b5d]"
              >
                <img
                  src={MEDIA.craftCollage}
                  alt="Architectural shadow and travertine craft study"
                  width={960}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="double-rule-box p-4 sm:p-5 bg-[var(--paper-tint)]">
                <p className="font-display font-extrabold uppercase text-xs tracking-[0.14em] opacity-75 mb-3">
                  Archival Ledger
                </p>
                <div data-reveal="stagger" className="divide-y divide-[var(--rule-faint)]">
                  {EDITION_METRICS.map((m) => (
                    <div
                      key={m.labelMain}
                      data-stagger-item
                      className="flex items-center justify-between gap-4 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="font-body text-[11px] uppercase tracking-[0.08em] opacity-70 leading-tight">
                          {m.labelTop}
                        </p>
                        <p className="font-display font-extrabold uppercase text-xl leading-none mt-0.5">
                          {m.labelMain}
                        </p>
                      </div>
                      <span
                        data-count={Number(m.value)}
                        data-count-pad={2}
                        className="font-display font-black text-4xl sm:text-5xl leading-none shrink-0"
                      >
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 4: Original Darkroom Contact Sheet Strip */}
        <ShowcaseReel projects={PROJECTS.slice(0, 8)} />

        {/* Chapter 5: Original Editorial Press-Clipping Reader */}
        <SpecimenNotes />

        {/* Chapter 6: Closing Dispatch Callout + Colophon Footer */}
        <DispatchBanner />
        <Footer />
      </main>
    </div>
  );
}
