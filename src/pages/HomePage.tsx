import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NewspaperNav } from "../components/NewspaperNav";
import { DragShowcase } from "../components/DragShowcase";
import { PostageStamp } from "../components/PostageStamp";
import { FitTextLine, FitTextStack } from "../components/FitTextLine";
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

  // Only stage the off-screen broadsheet entrance when landing directly on "/" at boot
  const [stagedForBootIntro] = useState(
    () =>
      !bootReady &&
      !hasPlayedHomeIntro &&
      typeof window !== "undefined" &&
      window.innerWidth >= 768 &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [introDone, setIntroDone] = useState(() => !stagedForBootIntro);

  useEditorialMotion(mainRef);

  useEffect(() => {
    document.title = `${PROFILE.name} : ${PROFILE.paperTitle}`;
  }, []);

  // Stage 2: Broadsheet glides in slowly from completely outside the bottom viewport AFTER preloader text clears
  useLayoutEffect(() => {
    if (!stagedForBootIntro || !bootReady || hasPlayedHomeIntro) return;
    const sheet = sheetRef.current;
    const main = mainRef.current;
    if (!sheet || !main) return;

    let finished = false;
    const finishIntro = () => {
      if (finished) return;
      finished = true;
      hasPlayedHomeIntro = true;
      setIntroDone(true);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const ctx = gsap.context(() => {
      const letters = main.querySelectorAll<HTMLElement>("[data-masthead-char]");

      const tl = gsap.timeline({
        onComplete: finishIntro,
      });

      if (letters.length) {
        gsap.set(letters, { yPercent: 108 });
      }

      tl.fromTo(
        sheet,
        {
          y: "115vh",
          scale: 0.86,
          rotateZ: -4.2,
          transformOrigin: "50% 0%",
        },
        {
          y: 0,
          scale: 1,
          rotateZ: 0,
          duration: 1.85,
          ease: "power3.inOut",
          clearProps: "transform,willChange",
        },
      );

      if (letters.length) {
        tl.to(
          letters,
          {
            yPercent: 0,
            duration: 0.95,
            stagger: 0.045,
            ease: "expo.out",
            clearProps: "transform",
          },
          "-=0.9",
        );
      }
    }, sheet);

    return () => ctx.revert();
  }, [bootReady, stagedForBootIntro]);

  // Safety guard so the homepage wrapper can never remain locked off-screen
  useEffect(() => {
    if (introDone) return;
    const guard = window.setTimeout(() => setIntroDone(true), 9500);
    return () => window.clearTimeout(guard);
  }, [introDone]);

  // Distinct non-overlapping project selections across top, upcoming, and bottom bands
  const topShowcase = [PROJECTS[0], PROJECTS[1], PROJECTS[4], PROJECTS[7], PROJECTS[8], PROJECTS[9]];
  const upcomingProject = PROJECTS[2]; // Kinetika House
  const bottomShowcase = [PROJECTS[3], PROJECTS[5], PROJECTS[4], PROJECTS[6]]; // Vesper, Nocturne, Meridian, Velvet

  return (
    <div
      className={introDone ? "min-h-[100dvh]" : "h-[100dvh] overflow-hidden"}
      style={{ backgroundColor: "var(--ink-primary)" }}
    >
      <div
        ref={sheetRef}
        className="min-h-[100dvh]"
        style={{
          backgroundColor: "var(--paper-base)",
          ...(stagedForBootIntro && !bootReady
            ? {
                transform: "translate3d(0, 115vh, 0) scale(0.86) rotate(-4.2deg)",
                transformOrigin: "50% 0%",
                willChange: "transform",
              }
            : {}),
        }}
      >
        <NewspaperNav mode="horizontal" />

        <main ref={mainRef} id="main-content" className="w-full overflow-x-clip">
          {/* First-Fold Broadsheet Hero: Full FARRELIO Masthead + Complete ALL WORK! Strip (zero laptop cut-off!) */}
          <div className="flex flex-col justify-evenly lg:min-h-[calc(100dvh-var(--nav-h))]">
            {/* Beat 1: Full-Bleed Edge-Filling Inverted Masthead (Uncut at Top!) */}
            <section aria-label="Masthead banner" className="safe-px pt-3 sm:pt-4 lg:pt-3">
              <div className="masthead-banner w-full">
                <h1
                  aria-label={PROFILE.masthead}
                  className="w-full text-center font-display font-extrabold uppercase leading-[0.84] flex justify-center overflow-hidden whitespace-nowrap"
                  style={{
                    fontSize: "clamp(3.75rem, min(25.5vw, 35dvh), 24rem)",
                    letterSpacing: "0.025em",
                  }}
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

            {/* Beat 2: 3-Column Editorial Drag Strip (ALL WORK!) cleanly framed inside the first viewport */}
            <DragShowcase
              projects={topShowcase}
              centerTitle="All Work!"
              centerSubtitle="A featured selection of recent specimen works."
              tip="TIP! Drag sideways to navigate"
              compact
            />
          </div>

          {/* Beat 3: Asymmetric 1/3 – 2/3 Artist Spread (matching reference scale contrast) */}
          <section
            aria-label="Profile overview"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 py-8 md:py-11 safe-px"
          >
            <div
              className="lg:col-span-4 flex flex-col justify-between lg:pr-8 lg:border-r"
              style={{ borderColor: "var(--rule-mid)" }}
            >
              <div>
                <h2 data-reveal="mask" className="font-display font-extrabold uppercase mb-5 space-y-1">
                  <FitTextLine className="font-display font-extrabold uppercase leading-[0.84] tracking-[-0.02em]">
                    Interactive
                  </FitTextLine>
                  <FitTextLine className="font-display font-extrabold uppercase leading-[0.8] tracking-[-0.02em]">
                    Artist!
                  </FitTextLine>
                </h2>
                <div
                  data-reveal="plate"
                  data-parallax
                  className="plate-frame border border-[#1d1d1b] aspect-[3/4] bg-[#7d6b5d] mb-5"
                >
                  <div className="plate-zoom">
                    <img
                      src={MEDIA.portraitSide}
                      alt="Editorial profile illustration wearing geometric brass spectacles"
                      width={600}
                      height={800}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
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

            <div className="lg:col-span-8 lg:pl-8 flex flex-col justify-between gap-6">
              <div
                data-reveal="plate"
                data-parallax
                className="plate-frame border border-[#1d1d1b] aspect-[4/3] bg-[#7d6b5d]"
              >
                <div className="plate-zoom">
                  <img
                    src={MEDIA.portraitMain}
                    alt={`Editorial portrait illustration of ${PROFILE.name}`}
                    width={1024}
                    height={768}
                    fetchPriority="high"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <FitTextStack
                lines={PROFILE.roles}
                className="space-y-1.5"
                lineClassName="font-display font-extrabold uppercase tracking-[-0.015em]"
                lastLineClassName="ink-underline"
                maxSize={132}
              />
            </div>
          </section>

          {/* Beat 4: Edge-Filling WEBSITE Block + Full-Height Flush-Right Serrated Postage Stamp */}
          <section
            aria-label="Practice statement"
            className="flex flex-col md:flex-row items-stretch gap-5 pt-2 pb-6 md:pb-8 safe-px"
          >
            <div data-reveal="mask" className="flex-1 min-w-0 masthead-banner px-3 sm:px-6">
              <FitTextLine
                as="h2"
                className="font-display font-extrabold uppercase leading-[0.84] tracking-[0.01em]"
                maxSize={340}
              >
                Website
              </FitTextLine>
            </div>
            <div className="flex items-center justify-center md:justify-end shrink-0 md:w-[clamp(165px,18vw,258px)]">
              <PostageStamp className="w-[min(220px,62vw)] md:w-full" />
            </div>
          </section>

          {/* Beat 5: Dense Broadsheet Spread : Upcoming Next + Studio Plate | Think, Create DELIVER + Notes + Oval CTA */}
          <section
            aria-label="Featured entry and philosophy"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 pb-8 md:pb-11 safe-px"
          >
            <div
              className="lg:col-span-8 lg:pr-8 lg:border-r flex flex-col gap-6"
              style={{ borderColor: "var(--rule-mid)" }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-stretch">
                <div className="sm:col-span-5 sm:pr-5 sm:border-r border-[var(--rule-mid)] flex flex-col justify-between gap-6">
                  <div>
                    <div data-reveal="mask" className="mb-3">
                      <FitTextLine
                        as="h2"
                        className="font-display font-extrabold uppercase leading-[0.86] tracking-[-0.02em]"
                        maxSize={92}
                      >
                        Upcoming Next
                      </FitTextLine>
                    </div>
                    <p className="font-editorial text-[clamp(1.65rem,2.7vw,2.65rem)] leading-[1.08]">
                      Fresh entry : a selected work from the latest digital releases.
                    </p>
                  </div>

                  <div className="space-y-3">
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
                      className="group w-full py-3.5 px-5 min-h-[52px] bg-[#1d1d1b] text-[#cdc6be] font-display font-extrabold uppercase text-xl tracking-wide flex items-center justify-between hover:bg-[#c03f13] hover:text-white transition-colors"
                    >
                      <span>Open Case Study</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </a>
                    <p className="text-xs sm:text-sm font-body opacity-75">
                      <strong className="font-display uppercase tracking-wider text-sm sm:text-base mr-1.5">Tip!</strong>
                      Click on the plate to explore
                    </p>
                  </div>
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
                  className="sm:col-span-7 group flex flex-col justify-between"
                >
                  <div>
                    <div
                      data-reveal="plate"
                      className="plate-frame border border-[#1d1d1b] aspect-[16/9] bg-[#beb5ab] mb-3"
                    >
                      <div className="plate-zoom">
                        <img
                          src={upcomingProject.thumbImage}
                          alt={upcomingProject.title}
                          width={640}
                          height={360}
                          className="w-full h-full object-cover"
                          style={{
                            objectPosition: upcomingProject.objectPosition ?? "center center",
                            ...(upcomingProject.imageFilter
                              ? { ["--tone-filter" as string]: upcomingProject.imageFilter }
                              : {}),
                          }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display text-2xl sm:text-[1.75rem] leading-none uppercase group-hover:text-[#c03f13] transition-colors">
                        {upcomingProject.title}
                      </h3>
                      {upcomingProject.isNew && <span className="badge-new">New</span>}
                    </div>
                    <p className="font-body text-sm sm:text-[15px] leading-[1.45] opacity-85">
                      {upcomingProject.summary}
                    </p>
                  </div>
                </a>
              </div>

              <div>
                <div
                  data-reveal="plate"
                  data-parallax
                  className="plate-frame border border-[#1d1d1b] aspect-[16/9] bg-[#7d6b5d]"
                >
                  <div className="plate-zoom">
                    <img
                      src={MEDIA.craftCollage}
                      alt="Editorial studio tabletop craft collage"
                      width={1024}
                      height={576}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 font-body text-xs uppercase tracking-[0.08em] opacity-70">
                  <span>Fig. 04 · Studio Drafting Desk &amp; Broadsheet Grid Proofs</span>
                  <span>Jakarta · {PROFILE.editionDate}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 lg:pl-8 flex flex-col gap-8">
              <div className="flex-1">
                <div className="lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)]">
                  <h2 data-reveal="mask" className="font-display font-extrabold uppercase mb-5 space-y-1">
                    <FitTextLine className="font-display font-extrabold uppercase leading-[0.84] tracking-[-0.02em]">
                      Think, Create
                    </FitTextLine>
                    <FitTextLine className="font-display font-extrabold uppercase leading-[0.8] tracking-[-0.02em]">
                      Deliver
                    </FitTextLine>
                  </h2>
                  <p className="dropcap font-body text-[clamp(1.08rem,1.46vw,1.42rem)] leading-[1.48] mb-5">
                    A strong digital project is created by clear structure and deep collaboration.
                    I design, develop, and deliver editorial websites built for clarity and longevity.
                  </p>
                  <p className="font-body text-[clamp(1.02rem,1.34vw,1.28rem)] leading-[1.5] opacity-90">
                    Like a print artisan, I start from raw grid proportions and expressive typography
                    before layering motion choreography and tactile WebGL craft with restraint.
                  </p>
                </div>
              </div>

              <a
                href="/work"
                data-magnetic
                data-cursor="OPEN"
                onClick={(e) => {
                  e.preventDefault();
                  void navigateWithCurtain("/work", { color: "#1d1d1b", horizontal: true });
                }}
                className="oval-cta shrink-0"
              >
                <span className="oval-label">All Work</span>
                <span className="oval-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </section>

          {/* Beat 6: 4-Column Edition & Craft Numbers Strip */}
          <section
            aria-label="Studio edition metrics"
            className="py-7 md:py-9 relative safe-px"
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

          {/* Beat 7: Full 3-Row Typographic Poster Collage (THE PIXEL / CRAFTED / ARTISAN) */}
          <section
            aria-label="Editorial typographic statement"
            className="py-8 md:py-12 space-y-5 md:space-y-6 safe-px"
          >
            {/* Row 1: [Cropped Portrait + THE] / [PIXEL]  |  Tall Editorial Plate */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              <div className="md:col-span-6 flex flex-col justify-between gap-4">
                <div className="flex items-stretch gap-4">
                  <div
                    data-reveal="plate"
                    className="plate-frame hidden sm:block w-28 md:w-36 lg:w-44 aspect-[3/4] border border-[#1d1d1b] shrink-0 bg-[#7d6b5d]"
                  >
                    <div className="plate-zoom">
                      <img
                        src={MEDIA.portraitSide}
                        alt="Editorial portrait detail"
                        width={260}
                        height={340}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                  <div className="flex-1 flex items-center min-w-0">
                    <div data-reveal="mask" className="w-full">
                      <FitTextLine
                        className="font-display font-extrabold uppercase leading-[0.8] tracking-[-0.02em]"
                        maxSize={250}
                      >
                        The
                      </FitTextLine>
                    </div>
                  </div>
                </div>
                <div data-reveal="mask" className="w-full">
                  <FitTextLine
                    as="h2"
                    className="font-display font-extrabold uppercase leading-[0.78] tracking-[-0.02em]"
                    maxSize={290}
                  >
                    Pixel
                  </FitTextLine>
                </div>
              </div>

              <div
                data-reveal="plate"
                data-parallax
                className="plate-frame md:col-span-6 border border-[#1d1d1b] aspect-[4/3] md:aspect-auto min-h-[260px] bg-[#7d6b5d]"
              >
                <div className="plate-zoom absolute inset-0">
                  <img
                    src={MEDIA.portraitMain}
                    alt="Editorial portrait print plate"
                    width={800}
                    height={700}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Row 2: Framed Sculpture Plate + Edge-to-Edge CRAFTED */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div
                data-reveal="plate"
                className="plate-frame md:col-span-3 border border-[#1d1d1b] aspect-[4/3] md:aspect-[5/4] bg-[#7d6b5d]"
              >
                <div className="plate-zoom">
                  <img
                    src={MEDIA.editorialTrophy}
                    alt="Brushed brass sculptural craft trophy illustration"
                    width={480}
                    height={384}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              <div data-reveal="mask" className="md:col-span-9 flex items-center">
                <FitTextLine
                  className="font-display font-extrabold uppercase leading-[0.8] tracking-[-0.015em]"
                  maxSize={280}
                >
                  Crafted
                </FitTextLine>
              </div>
            </div>

            {/* Row 3: Edge-Filling Inverted ARTISAN Block + Clean Editorial Colophon */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              <div data-reveal="mask" className="md:col-span-8 masthead-banner px-3 sm:px-6">
                <FitTextLine
                  as="h2"
                  className="font-display font-extrabold uppercase leading-[0.84] tracking-[0.01em]"
                  maxSize={285}
                >
                  Artisan
                </FitTextLine>
              </div>
              <div className="md:col-span-4 flex flex-col justify-between gap-3 py-1">
                <p className="font-body text-[clamp(1.05rem,1.38vw,1.32rem)] leading-[1.42] opacity-90">
                  Across independent commissions and studio collaborations,{" "}
                  <span className="ink-underline">every edition</span> balances typographic
                  restraint with interactive depth.
                </p>
                <div data-reveal="mask" className="w-full">
                  <FitTextLine
                    as="p"
                    className="font-display font-extrabold uppercase leading-[0.86] tracking-[-0.02em]"
                    maxSize={118}
                  >
                    {PROFILE.masthead}
                  </FitTextLine>
                </div>
                <p className="font-body text-sm md:text-base opacity-85 leading-[1.4]">
                  Art Direction, Editorial Systems, Interactive Motion, Creative Coding &amp; WebGL.
                </p>
              </div>
            </div>
          </section>

          {/* Beat 8: 4-Card Overlapping Coupon Deck */}
          <ReviewDeck />

          {/* Beat 9: Bottom Distinct Showcase Strip (MORE WORKS! instead of repeating ALL WORK!) */}
          <DragShowcase
            projects={bottomShowcase}
            centerTitle="More Works!"
            centerSubtitle="Curated editions from the studio archive."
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
