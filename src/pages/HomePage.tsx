import { useEffect, useRef } from "react";
import gsap from "gsap";
import { NewspaperNav } from "../components/NewspaperNav";
import { DragShowcase } from "../components/DragShowcase";
import { PostageStamp } from "../components/PostageStamp";
import { ReviewDeck } from "../components/ReviewDeck";
import { MarqueeCTA } from "../components/MarqueeCTA";
import { Footer } from "../components/Footer";
import { useTransition } from "../context/TransitionContext";
import { EDITION_METRICS, MEDIA, PROFILE, PROJECTS } from "../data/portfolio";
import { useLenis } from "../lib/useLenis";
import { useEditorialMotion } from "../lib/useEditorialMotion";

let hasPlayedHomeIntro = false;

export function HomePage() {
  useLenis({ orientation: "vertical" });
  const { bootReady, navigateWithCurtain } = useTransition();
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);

  useEditorialMotion(mainRef);

  useEffect(() => {
    document.title = `${PROFILE.name} : ${PROFILE.paperTitle}`;
  }, []);

  // Broadsheet press-table arrival timeline triggered ONLY after all images & fonts are preloaded
  useEffect(() => {
    if (!bootReady || hasPlayedHomeIntro) return;
    const sheet = sheetRef.current;
    const main = mainRef.current;
    if (!sheet || !main) return;

    const isDesktop = window.innerWidth >= 768;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    hasPlayedHomeIntro = true;
    if (!isDesktop || isReduced) return;

    const ctx = gsap.context(() => {
      const letters = main.querySelectorAll<HTMLElement>("[data-masthead-char]");

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(
        sheet,
        { scale: 0.84, rotateZ: -3.2, y: "9vh", transformOrigin: "50% 45%" },
        {
          scale: 1,
          rotateZ: 0,
          y: 0,
          duration: 1.15,
          ease: "expo.inOut",
          clearProps: "transform",
        },
      );

      if (letters.length) {
        tl.fromTo(
          letters,
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 0.78,
            stagger: 0.032,
            ease: "expo.out",
            clearProps: "transform",
          },
          "-=0.55",
        );
      }
    }, sheet);

    return () => ctx.revert();
  }, [bootReady]);

  const topShowcase = PROJECTS.slice(0, 6);
  const bottomShowcase = PROJECTS.slice(2, 8);
  const upcomingProject = PROJECTS[1];

  return (
    <div className="min-h-[100dvh]" style={{ backgroundColor: "var(--ink-primary)" }}>
      <div
        ref={sheetRef}
        className="min-h-[100dvh]"
        style={{ backgroundColor: "var(--paper-base)" }}
      >
        <NewspaperNav mode="horizontal" />

        <main ref={mainRef} id="main-content" className="w-full overflow-x-clip">
          {/* Beat 1: Top 3-Column Editorial Drag Strip */}
          <DragShowcase
            projects={topShowcase}
            centerTitle="All Work!"
            centerSubtitle="A featured selection of recent specimen works."
            tip="TIP! Drag sideways to navigate"
          />

          {/* Beat 2: Full-Bleed Edge-Filling Inverted Masthead */}
          <section aria-label="Masthead banner" className="safe-px">
            <div className="masthead-banner w-full">
              <h1
                aria-label={PROFILE.masthead}
                className="w-full text-center font-display font-extrabold uppercase tracking-[-0.025em] leading-[0.86] flex justify-center overflow-hidden"
                style={{ fontSize: "clamp(3.3rem, 20.6vw, 24rem)" }}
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
          </section>

          {/* Beat 3: Asymmetric 1/3 – 2/3 Artist Spread */}
          <section
            aria-label="Profile overview"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 py-10 md:py-14 safe-px"
          >
            <div
              className="lg:col-span-4 flex flex-col justify-between lg:pr-8 lg:border-r"
              style={{ borderColor: "var(--rule-mid)" }}
            >
              <div>
                <h2
                  data-reveal="mask"
                  className="font-display font-extrabold uppercase text-[clamp(2.9rem,6.5vw,6.8rem)] leading-[0.84] mb-5"
                >
                  <span className="block ruled-line pb-1">Interactive</span>
                  <span className="block ruled-line pt-1 pb-1">Artist!</span>
                </h2>
                <div
                  data-reveal="plate"
                  data-parallax
                  className="border border-[#1d1d1b] overflow-hidden aspect-[3/4] bg-[#7d6b5d] mb-5"
                >
                  <img
                    src={MEDIA.portraitSide}
                    alt="Editorial profile illustration wearing geometric brass spectacles"
                    width={600}
                    height={800}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <p
                data-reveal="mask"
                className="dropcap font-body text-[clamp(1.05rem,1.42vw,1.38rem)] leading-[1.46] opacity-90"
              >
                As a multidisciplinary independent creator, {PROFILE.name} focuses on crafting
                memorable digital publications through expressive typography, deliberate motion,
                and tactile front-end engineering.
              </p>
            </div>

            <div className="lg:col-span-8 lg:pl-8 flex flex-col justify-between">
              <div
                data-reveal="plate"
                data-parallax
                className="border border-[#1d1d1b] overflow-hidden aspect-[4/3] bg-[#7d6b5d] mb-6"
              >
                <img
                  src={MEDIA.portraitMain}
                  alt={`Editorial portrait illustration of ${PROFILE.name}`}
                  width={1024}
                  height={768}
                  fetchPriority="high"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div data-reveal="stagger" className="space-y-0.5">
                {PROFILE.roles.map((role, idx) => (
                  <p
                    key={role}
                    data-stagger-item
                    className={`font-display font-extrabold uppercase text-[clamp(2rem,5.8vw,6rem)] leading-[0.88] tracking-[-0.02em] ruled-line py-1 ${
                      idx === PROFILE.roles.length - 1 ? "ink-underline" : ""
                    }`}
                  >
                    {role}
                  </p>
                ))}
              </div>
            </div>
          </section>

          {/* Beat 4: Edge-Filling WEBSITE Block + Serrated Postage Stamp */}
          <section
            aria-label="Practice statement"
            className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch py-6 md:py-8 safe-px"
          >
            <div data-reveal="mask" className="md:col-span-9 masthead-banner">
              <h2
                className="w-full text-center font-display font-extrabold uppercase tracking-[-0.025em] leading-[0.86]"
                style={{ fontSize: "clamp(3.2rem, 17.5vw, 19rem)" }}
              >
                Website
              </h2>
            </div>
            <div className="md:col-span-3 flex items-center justify-center">
              <PostageStamp className="w-[min(210px,54vw)] md:w-full max-w-[230px]" />
            </div>
          </section>

          {/* Beat 5: Upcoming Next + Craft Plate + Think Create Deliver & Oval ALL WORK */}
          <section
            aria-label="Featured entry and philosophy"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 py-10 md:py-14 relative safe-px"
          >
            <div
              data-reveal="rule"
              aria-hidden="true"
              className="absolute top-0 left-[var(--page-px)] right-[var(--page-px)] h-px"
              style={{ backgroundColor: "var(--rule-mid)" }}
            />
            <div
              className="lg:col-span-8 lg:pr-8 lg:border-r flex flex-col gap-8"
              style={{ borderColor: "var(--rule-mid)" }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                <div className="sm:col-span-5 sm:pr-5 sm:border-r border-[var(--rule-mid)]">
                  <h2
                    data-reveal="mask"
                    className="font-display font-extrabold uppercase text-[clamp(2.2rem,4vw,3.8rem)] leading-[0.86] mb-3"
                  >
                    Upcoming Next
                  </h2>
                  <p className="font-editorial text-[clamp(1.3rem,2vw,1.95rem)] leading-[1.12] mb-4">
                    Fresh entry : a selected specimen from the latest digital release.
                  </p>
                  <p className="text-xs font-body opacity-75">
                    <strong className="font-display uppercase tracking-wider text-sm mr-1">Tip!</strong>
                    Click the plate to explore
                  </p>
                </div>
                <a
                  href={`/work/${upcomingProject.slug}`}
                  data-cursor="VIEW"
                  onClick={(e) => {
                    e.preventDefault();
                    void navigateWithCurtain(`/work/${upcomingProject.slug}`, {
                      color: "#1d1d1b",
                      image: upcomingProject.heroImage,
                    });
                  }}
                  className="sm:col-span-7 group block"
                >
                  <div
                    data-reveal="plate"
                    className="border border-[#1d1d1b] overflow-hidden aspect-[16/9] bg-[#beb5ab] mb-3"
                  >
                    <img
                      src={upcomingProject.thumbImage}
                      alt={upcomingProject.title}
                      width={640}
                      height={360}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display text-2xl uppercase group-hover:text-[#c03f13] transition-colors">
                      {upcomingProject.title}
                    </h3>
                    <span className="badge-new">New</span>
                  </div>
                  <p className="font-body text-sm leading-[1.45] opacity-85">
                    {upcomingProject.summary}
                  </p>
                </a>
              </div>

              <div
                data-reveal="plate"
                data-parallax
                className="border border-[#1d1d1b] overflow-hidden aspect-[16/10] bg-[#7d6b5d]"
              >
                <img
                  src={MEDIA.craftCollage}
                  alt="Architectural shadow and travertine craft study"
                  width={1024}
                  height={640}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-4 lg:pl-8 flex flex-col justify-between gap-8">
              <div>
                <h2
                  data-reveal="mask"
                  className="font-display font-extrabold uppercase text-[clamp(2.8rem,5.4vw,5.6rem)] leading-[0.84] mb-6"
                >
                  <span className="block ruled-line pb-1">Think, Create</span>
                  <span className="block pt-1">Deliver</span>
                </h2>
                <p className="dropcap font-body text-[clamp(1.05rem,1.4vw,1.35rem)] leading-[1.48] mb-5">
                  A strong digital project emerges from clear structure and honest collaboration.
                  I design, develop, and deliver editorial websites built for clarity and longevity.
                </p>
                <p className="font-body text-[clamp(1rem,1.3vw,1.25rem)] leading-[1.5] opacity-90">
                  Like a print artisan, each build starts with raw grid proportions and typography
                  before motion and interactive shaders are layered with restraint.
                </p>
              </div>

              <a
                href="/work"
                data-magnetic
                data-cursor="OPEN"
                onClick={(e) => {
                  e.preventDefault();
                  void navigateWithCurtain("/work", { color: "#cdc6be", horizontal: true });
                }}
                className="oval-cta"
              >
                <span className="oval-label">All Work</span>
                <span className="oval-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </section>

          {/* Beat 6: 4-Column Newspaper Edition Numbers Strip (zero 320px collision) */}
          <section
            aria-label="Specimen edition numbers"
            className="py-8 md:py-10 relative safe-px"
          >
            <div
              data-reveal="rule"
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-px"
              style={{ backgroundColor: "var(--rule-mid)" }}
            />
            <div
              data-reveal="rule"
              aria-hidden="true"
              className="absolute bottom-0 left-0 right-0 h-px"
              style={{ backgroundColor: "var(--rule-mid)" }}
            />
            <div
              data-reveal="stagger"
              className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4"
            >
              {EDITION_METRICS.map((m) => (
                <div
                  key={m.labelMain}
                  data-stagger-item
                  className="flex items-center justify-between lg:justify-center gap-4 px-2"
                >
                  <div className="min-w-0">
                    <p className="font-body text-xs md:text-sm uppercase tracking-[0.08em] opacity-80">
                      {m.labelTop}
                    </p>
                    <p className="font-display font-extrabold uppercase text-[clamp(2rem,3.4vw,3.4rem)] leading-[0.88]">
                      {m.labelMain}
                    </p>
                  </div>
                  <span
                    data-count={Number(m.value)}
                    data-count-pad={2}
                    className="font-display font-black text-[clamp(3.6rem,6.8vw,6.6rem)] leading-[0.8] shrink-0"
                  >
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Beat 7: Typographic Poster Collage (THE PIXEL / CRAFT / ARTISAN) */}
          <section
            aria-label="Editorial typographic statement"
            className="py-10 md:py-16 space-y-6 safe-px"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-6 flex items-center gap-4">
                <div
                  data-reveal="plate"
                  className="hidden sm:block w-28 md:w-36 aspect-[3/4] border border-[#1d1d1b] overflow-hidden shrink-0 bg-[#7d6b5d]"
                >
                  <img
                    src={MEDIA.portraitSide}
                    alt="Editorial profile close-up"
                    width={240}
                    height={320}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <h2
                  data-reveal="mask"
                  className="font-display font-extrabold uppercase text-[clamp(3.8rem,10.5vw,10rem)] leading-[0.82]"
                >
                  The
                  <br />
                  Pixel
                </h2>
              </div>
              <div
                data-reveal="plate"
                data-parallax
                className="md:col-span-6 border border-[#1d1d1b] overflow-hidden aspect-[4/3] bg-[#7d6b5d]"
              >
                <img
                  src={MEDIA.portraitMain}
                  alt="Editorial portrait print plate"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              <div data-reveal="mask" className="md:col-span-8 masthead-banner">
                <h2
                  className="w-full text-center font-display font-extrabold uppercase tracking-[-0.025em] leading-[0.86]"
                  style={{ fontSize: "clamp(3.4rem, 15.5vw, 15rem)" }}
                >
                  Artisan
                </h2>
              </div>
              <div className="md:col-span-4 flex flex-col justify-center gap-3">
                <p className="font-body text-[clamp(1rem,1.25vw,1.2rem)] leading-[1.45] opacity-90">
                  Placeholder specimen edition prepared for{" "}
                  <strong className="font-semibold">{PROFILE.name}</strong>. Replace dummy
                  collaborations, notes, and case studies anytime inside{" "}
                  <code className="text-xs px-1 py-0.5 bg-[var(--paper-deep)]">
                    src/data/portfolio.ts
                  </code>
                  .
                </p>
                <p
                  data-reveal="mask"
                  className="font-display font-extrabold uppercase text-[clamp(2.2rem,3.6vw,3.5rem)] leading-[0.88]"
                >
                  Editorial Craft
                </p>
                <p className="font-body text-sm opacity-75">
                  Paper Texture • Hairline Rules • On-Demand WebGL • Single Lenis Engine
                </p>
              </div>
            </div>
          </section>

          {/* Beat 8: 4-Card Overlapping Coupon Deck */}
          <ReviewDeck />

          {/* Beat 9: Bottom 3-Column Highlight Strip */}
          <DragShowcase
            projects={bottomShowcase}
            centerTitle="All Work!"
            centerSubtitle="Handpicked highlights spanning recent editions."
            tip="TIP! Drag or click sides to explore"
          />

          {/* Beat 10: Infinite CTA Marquee + Single-Row Colophon */}
          <MarqueeCTA />
          <Footer />
        </main>
      </div>
    </div>
  );
}
