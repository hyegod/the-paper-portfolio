import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HamburgerButton } from "../components/NewspaperNav";
import { GalleryDrawer } from "../components/GalleryDrawer";
import { PostageStamp } from "../components/PostageStamp";
import { MarqueeCTA } from "../components/MarqueeCTA";
import { Footer } from "../components/Footer";
import { useTransition } from "../context/TransitionContext";
import { PROFILE, PROJECTS } from "../data/portfolio";
import { useLenis } from "../lib/useLenis";
import { useEditorialMotion } from "../lib/useEditorialMotion";
import { NotFoundPage } from "./NotFoundPage";

export function CaseStudyPage() {
  const { slug } = useParams();
  const { menuOpen, toggleMenu, navigateWithCurtain, openContact } = useTransition();
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const mainRef = useRef<HTMLElement | null>(null);
  const lenisRef = useLenis({ orientation: "vertical" });

  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? PROJECTS[idx] : null;

  useEditorialMotion(mainRef, [slug]);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} : ${PROFILE.paperTitle}`;
    }
    setGalleryOpen(false);
    setGalleryIndex(0);
    const frame = requestAnimationFrame(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(frame);
  }, [project, lenisRef]);

  if (!project) return <NotFoundPage />;

  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  const openPlate = (plateIdx: number) => {
    setGalleryIndex(plateIdx);
    setGalleryOpen(true);
  };

  const closeGallery = useCallback(() => setGalleryOpen(false), []);

  return (
    <div className="min-h-[100dvh] overflow-x-clip" style={{ backgroundColor: "var(--paper-base)" }}>
      {/* Floating Top-Left BACK ALL pill + Top-Right pure 2-line Menu button */}
      <a
        href="/work"
        data-cursor="OPEN"
        onClick={(e) => {
          e.preventDefault();
          void navigateWithCurtain("/work", { color: "#1d1d1b", horizontal: true });
        }}
        className="fixed top-4 left-4 md:top-6 md:left-6 z-[82] inline-flex items-center gap-2 px-4 py-2 min-h-[44px] border border-[#1d1d1b] font-display font-extrabold uppercase text-sm sm:text-base tracking-wide hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors"
        style={{
          backgroundColor: "var(--paper-base)",
          borderRadius: "var(--radius-pill-sm)",
        }}
      >
        <span aria-hidden="true">←</span>
        <span>Back All</span>
      </a>

      <div
        className="fixed top-4 right-4 md:top-6 md:right-6 z-[82] rounded-full border transition-colors"
        style={{
          backgroundColor: menuOpen ? "var(--ink-primary)" : "var(--paper-base)",
          borderColor: menuOpen ? "rgba(205,198,190,0.3)" : "var(--ink-primary)",
          color: menuOpen ? "var(--paper-base)" : "var(--ink-primary)",
        }}
      >
        <HamburgerButton menuOpen={menuOpen} onToggle={toggleMenu} barWidth="w-6" />
      </div>

      {/* Main wrapper shifts left smoothly on desktop (lg+) when gallery drawer opens */}
      <div className={`case-wrap ${galleryOpen ? "case-wrap-shifted" : ""}`}>
        <main ref={mainRef} id="main-content">
          {/* Torn-Paper Full-Bleed Hero */}
          <section className="relative w-full">
            <div data-parallax className="relative w-full h-[52vh] md:h-[62vh] overflow-hidden bg-[#1d1d1b]">
              <img
                src={project.heroImage}
                alt={project.title}
                width={1440}
                height={810}
                fetchPriority="high"
                className="w-full h-full object-cover"
                style={{
                  objectPosition: project.objectPosition ?? "center center",
                  ...(project.imageFilter ? { ["--tone-filter" as string]: project.imageFilter } : {}),
                }}
              />
            </div>

            {/* Dual-layer tactile Torn-Paper Edge Divider */}
            <div className="relative -mt-12 md:-mt-16 w-full leading-none pointer-events-none select-none">
              <svg
                viewBox="0 0 1440 96"
                preserveAspectRatio="none"
                className="w-full h-12 md:h-20 block"
                aria-hidden="true"
              >
                <path
                  d="M0,48 L36,34 L72,50 L118,28 L164,44 L212,24 L268,42 L318,20 L376,36 L432,16 L494,32 L548,14 L608,30 L674,10 L738,28 L798,12 L862,32 L922,16 L986,38 L1046,20 L1110,42 L1172,26 L1234,48 L1298,32 L1362,50 L1440,36 L1440,96 L0,96 Z"
                  fill="#e8e1d8"
                />
                <path
                  d="M0,58 L42,46 L88,60 L132,38 L184,54 L236,34 L288,52 L344,30 L402,48 L458,28 L520,44 L578,24 L640,40 L702,22 L762,38 L824,24 L886,44 L946,28 L1010,48 L1072,32 L1134,54 L1198,38 L1260,58 L1326,44 L1388,60 L1440,48 L1440,96 L0,96 Z"
                  fill="#cdc6be"
                />
              </svg>
            </div>

            {/* Clean unclipped giant H1 below the tear edge */}
            <div className="w-full pt-4 md:pt-6 pb-8 text-center safe-px" style={{ backgroundColor: "var(--paper-base)" }}>
              <h1
                data-reveal="mask"
                className="font-display font-extrabold uppercase tracking-[-0.025em] leading-[0.88] break-words"
                style={{ fontSize: "clamp(2.5rem, 11.8vw, 11.5rem)" }}
              >
                {project.title}
              </h1>
              <p className="font-editorial text-[clamp(1.2rem,2.2vw,2.1rem)] opacity-85 mt-3 max-w-[38ch] mx-auto">
                {project.role}
              </p>
            </div>

            {/* 3-Zone Metadata Strip */}
            <div
              className="border-y py-4 flex flex-wrap items-center justify-between gap-4 safe-px"
              style={{ borderColor: "var(--rule-mid)" }}
            >
              <p className="font-body text-sm md:text-base">
                <strong className="font-semibold">Client:</strong> {project.client}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {project.categories.map((cat) => (
                  <span
                    key={cat}
                    className="px-2.5 py-1 bg-[#1d1d1b] text-[#cdc6be] font-display uppercase text-xs sm:text-sm tracking-wider"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <span className="font-body text-sm md:text-base">© {project.year}</span>
                <button
                  type="button"
                  onClick={() => document.getElementById("story")?.scrollIntoView({ behavior: "smooth" })}
                  aria-label="Scroll to project story"
                  className="w-11 h-11 rounded-full border border-[#1d1d1b] flex items-center justify-center hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors"
                >
                  ↓
                </button>
              </div>
            </div>
          </section>

          {/* Drop-cap Intro & Magnetic Oval CTA */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-9 md:py-12 safe-px">
            <p
              data-reveal="mask"
              className="lg:col-span-7 dropcap font-body text-[clamp(1.15rem,1.7vw,1.6rem)] leading-[1.48]"
            >
              {project.summary}
            </p>
            <div className="lg:col-span-5">
              <button
                type="button"
                data-magnetic
                data-cursor="WRITE"
                onClick={() => openContact(`Specimen Inquiry: ${project.title}`)}
                className="oval-cta"
              >
                <span className="oval-label">{project.liveLabel}</span>
                <span className="oval-arrow" aria-hidden="true">→</span>
              </button>
            </div>
          </section>

          {/* Dashed Coupon Story Box + Framed Showcase Plate with Gallery Trigger */}
          <section id="story" className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 safe-px">
            <div
              data-reveal="stagger"
              className="lg:col-span-5 border border-dashed border-[#1d1d1b] rounded-[12px] p-5 sm:p-6 md:p-8 flex flex-col justify-between gap-8"
            >
              <div>
                <div data-stagger-item className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <h2 className="font-display font-extrabold uppercase text-[clamp(3.2rem,6vw,5.8rem)] leading-[0.82]">
                      The
                      <br />
                      Work
                    </h2>
                    <span className="inline-block mt-1 px-3 py-0.5 bg-[#1d1d1b] text-[#cdc6be] font-display font-extrabold uppercase text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.86]">
                      Story
                    </span>
                  </div>
                  <PostageStamp className="w-20 sm:w-24 md:w-28 shrink-0" />
                </div>

                <div data-stagger-item className="space-y-4 font-body text-base md:text-lg leading-[1.58] opacity-90">
                  {project.storyParagraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>

              <div data-stagger-item className="pt-5 border-t border-[var(--rule-mid)]">
                <p className="font-display uppercase text-xs tracking-[0.14em] opacity-70 mb-2">
                  Deliverables
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.deliverables.map((d) => (
                    <span key={d} className="text-xs font-body px-2.5 py-1 border border-[#1d1d1b]">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div
              data-reveal="plate"
              className="plate-frame lg:col-span-7 relative border border-[#1d1d1b] min-h-[300px] sm:min-h-[380px] md:min-h-[480px] bg-[#beb5ab]"
            >
              <div className="plate-zoom absolute inset-0">
                <img
                  src={project.heroImage}
                  alt={`${project.title} showcase frame`}
                  width={960}
                  height={640}
                  className="w-full h-full object-cover"
                  style={{
                    objectPosition: project.objectPosition ?? "center center",
                    ...(project.imageFilter ? { ["--tone-filter" as string]: project.imageFilter } : {}),
                  }}
                />
              </div>
              <button
                type="button"
                data-gallery-open="true"
                data-cursor="OPEN"
                onClick={() => openPlate(0)}
                className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 px-4 sm:px-5 py-2.5 sm:py-3 min-h-[44px] border border-[#1d1d1b] font-display font-extrabold uppercase text-base sm:text-lg tracking-wide flex items-center gap-2.5 hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors"
                style={{ backgroundColor: "var(--paper-base)" }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="1" y="1" width="6" height="6" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="9" y="1" width="6" height="6" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="1" y="9" width="6" height="6" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="9" y="9" width="6" height="6" stroke="currentColor" strokeWidth="1.5" />
                </svg>
                <span>Gallery ({project.galleryImages.length})</span>
              </button>
            </div>
          </section>

          {/* 3-Column NEXT PROJECTS! Strip */}
          <section
            aria-label="Next projects"
            className="border-t border-[var(--rule-mid)] py-10 md:py-12 safe-px"
          >
            <div data-reveal="stagger" className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              <div data-stagger-item className="md:col-span-4">
                <a
                  href={`/work/${prevProject.slug}`}
                  data-cursor="VIEW"
                  onClick={(e) => {
                    e.preventDefault();
                    void navigateWithCurtain(`/work/${prevProject.slug}`, {
                      color: "#1d1d1b",
                      image: prevProject.heroImage,
                    });
                  }}
                  className="group block"
                >
                  <div className="plate-frame border border-[#1d1d1b] aspect-[16/9] bg-[#beb5ab] mb-3">
                    <div className="plate-zoom">
                      <img
                        src={prevProject.thumbImage}
                        alt={prevProject.title}
                        width={640}
                        height={360}
                        className="w-full h-full object-cover"
                        style={{
                          objectPosition: prevProject.objectPosition ?? "center center",
                          ...(prevProject.imageFilter
                            ? { ["--tone-filter" as string]: prevProject.imageFilter }
                            : {}),
                        }}
                      />
                    </div>
                  </div>
                  <h3 className="font-display font-extrabold uppercase text-2xl group-hover:text-[#c03f13] transition-colors">
                    {prevProject.title}
                  </h3>
                  <p className="font-body text-sm opacity-80 mt-1 line-clamp-2">
                    {prevProject.summary}
                  </p>
                </a>
              </div>

              <div
                data-stagger-item
                className="md:col-span-4 flex flex-col items-center justify-center text-center px-6 md:border-x border-[var(--rule-mid)] py-4"
              >
                <h2 className="font-display font-extrabold uppercase text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.88] mb-2">
                  Next Projects!
                </h2>
                <p className="font-editorial text-2xl leading-tight mb-3">
                  Continue exploring the specimen archive.
                </p>
                <span className="text-xs font-body opacity-75">TIP! Click either side plate</span>
              </div>

              <div data-stagger-item className="md:col-span-4">
                <a
                  href={`/work/${nextProject.slug}`}
                  data-cursor="VIEW"
                  onClick={(e) => {
                    e.preventDefault();
                    void navigateWithCurtain(`/work/${nextProject.slug}`, {
                      color: "#1d1d1b",
                      image: nextProject.heroImage,
                    });
                  }}
                  className="group block"
                >
                  <div className="plate-frame border border-[#1d1d1b] aspect-[16/9] bg-[#beb5ab] mb-3">
                    <div className="plate-zoom">
                      <img
                        src={nextProject.thumbImage}
                        alt={nextProject.title}
                        width={640}
                        height={360}
                        className="w-full h-full object-cover"
                        style={{
                          objectPosition: nextProject.objectPosition ?? "center center",
                          ...(nextProject.imageFilter
                            ? { ["--tone-filter" as string]: nextProject.imageFilter }
                            : {}),
                        }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-extrabold uppercase text-2xl group-hover:text-[#c03f13] transition-colors">
                      {nextProject.title}
                    </h3>
                    {nextProject.isNew && <span className="badge-new">New</span>}
                  </div>
                  <p className="font-body text-sm opacity-80 mt-1 line-clamp-2">
                    {nextProject.summary}
                  </p>
                </a>
              </div>
            </div>
          </section>

          <MarqueeCTA />
          <Footer />
        </main>
      </div>

      <GalleryDrawer
        open={galleryOpen}
        onClose={closeGallery}
        title={project.title}
        items={project.galleryImages}
        initialIndex={galleryIndex}
      />
    </div>
  );
}
