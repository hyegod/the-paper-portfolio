import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
import { NewspaperNav } from "../components/NewspaperNav";
import { GalleryDrawer } from "../components/GalleryDrawer";
import { PostageStamp } from "../components/PostageStamp";
import { DispatchBanner } from "../components/DispatchBanner";
import { Footer } from "../components/Footer";
import { useTransition } from "../context/TransitionContext";
import { PROFILE, PROJECTS } from "../data/portfolio";
import { useLenis } from "../lib/useLenis";
import { useEditorialMotion } from "../lib/useEditorialMotion";
import { NotFoundPage } from "./NotFoundPage";

export function CaseStudyPage() {
  const { slug } = useParams();
  const { navigateWithCurtain, openContact } = useTransition();
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const mainRef = useRef<HTMLElement | null>(null);
  useLenis({ orientation: "vertical" });

  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? PROJECTS[idx] : null;

  useEditorialMotion(mainRef, [slug]);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} : ${PROFILE.paperTitle}`;
    }
    setGalleryOpen(false);
    setGalleryIndex(0);
  }, [project]);

  if (!project) return <NotFoundPage />;

  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  const openPlate = (plateIdx: number) => {
    setGalleryIndex(plateIdx);
    setGalleryOpen(true);
  };

  return (
    <div className="min-h-[100dvh] overflow-x-clip">
      <NewspaperNav />

      <main ref={mainRef} id="main-content">
        {/* Clean Archival Breadcrumb Bar */}
        <div className="safe-px border-b border-[var(--rule-mid)] flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs font-display uppercase tracking-[0.12em]">
          <a
            href="/work"
            data-cursor="OPEN"
            onClick={(e) => {
              e.preventDefault();
              void navigateWithCurtain("/work", { color: "#cdc6be", horizontal: true });
            }}
            className="inline-flex items-center gap-2 min-h-[44px] pr-2 hover:text-[#c03f13] transition-colors"
          >
            <span aria-hidden="true">←</span>
            <span>Archive Index</span>
          </a>

          <div className="flex items-center gap-3 opacity-75">
            <span>Edition {String(idx + 1).padStart(2, "0")} / {PROJECTS.length}</span>
            <span aria-hidden="true" className="hidden sm:inline">|</span>
            <span className="hidden sm:inline">© {project.year}</span>
          </div>
        </div>

        {/* Cover Header */}
        <section className="safe-px pt-6 sm:pt-8 pb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="px-2.5 py-1 bg-[#1d1d1b] text-[#cdc6be] font-display uppercase text-xs tracking-[0.1em]"
              >
                {cat}
              </span>
            ))}
            {project.isNew && <span className="badge-new">New</span>}
          </div>

          <h1
            data-reveal="mask"
            className="font-display font-extrabold uppercase tracking-[-0.025em] leading-[0.88] break-words"
            style={{ fontSize: "clamp(2.35rem, 10vw, 9.5rem)" }}
          >
            {project.title}
          </h1>

          <p className="font-editorial text-[clamp(1.25rem,2.4vw,2.2rem)] opacity-85 mt-3 max-w-[40ch]">
            {project.role}
          </p>

          {/* 4-cell dossier metadata strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[var(--rule-mid)] mt-6 divide-y lg:divide-y-0 divide-[var(--rule-faint)]">
            <div className="py-3 pr-3">
              <p className="font-display text-[11px] uppercase tracking-[0.12em] opacity-65">Client</p>
              <p className="font-body text-sm sm:text-base mt-0.5 break-words">{project.client}</p>
            </div>
            <div className="py-3 pl-3 lg:pl-4 lg:border-l border-[var(--rule-faint)]">
              <p className="font-display text-[11px] uppercase tracking-[0.12em] opacity-65">Year</p>
              <p className="font-body text-sm sm:text-base mt-0.5">{project.year}</p>
            </div>
            <div className="py-3 pr-3 lg:pl-4 lg:border-l border-[var(--rule-faint)]">
              <p className="font-display text-[11px] uppercase tracking-[0.12em] opacity-65">Plates</p>
              <p className="font-body text-sm sm:text-base mt-0.5">
                {String(project.galleryImages.length).padStart(2, "0")} Archival Frames
              </p>
            </div>
            <div className="py-3 pl-3 lg:pl-4 lg:border-l border-[var(--rule-faint)]">
              <p className="font-display text-[11px] uppercase tracking-[0.12em] opacity-65">Jump</p>
              <button
                type="button"
                onClick={() => document.getElementById("story")?.scrollIntoView({ behavior: "smooth" })}
                className="font-display font-extrabold uppercase text-sm tracking-wider underline underline-offset-4 hover:text-[#c03f13] min-h-[28px]"
              >
                Read Story ↓
              </button>
            </div>
          </div>
        </section>

        {/* Hero Artwork Frame + Dedicated Caption & Gallery Trigger Bar */}
        <section className="safe-px pb-12">
          <div className="border border-[#1d1d1b] bg-[#1d1d1b] overflow-hidden aspect-[16/10] md:aspect-[21/10]">
            <div data-parallax className="w-full h-full">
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
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-b border-[var(--rule-mid)] pb-3">
            <span className="font-display uppercase text-xs tracking-[0.12em] opacity-75">
              Plate 01 · Full Contact Sheet
            </span>
            <button
              type="button"
              data-gallery-open="true"
              data-cursor="OPEN"
              onClick={() => openPlate(0)}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] border border-[#1d1d1b] font-display font-extrabold uppercase text-sm tracking-[0.08em] hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="1" y="1" width="6" height="6" stroke="currentColor" strokeWidth="1.5" />
                <rect x="9" y="1" width="6" height="6" stroke="currentColor" strokeWidth="1.5" />
                <rect x="1" y="9" width="6" height="6" stroke="currentColor" strokeWidth="1.5" />
                <rect x="9" y="9" width="6" height="6" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span>Open Gallery ({project.galleryImages.length})</span>
            </button>
          </div>
        </section>

        {/* Monograph Story & Inline Clickable Plates */}
        <section id="story" className="safe-px pb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left sticky dossier */}
          <aside className="lg:col-span-4 lg:sticky double-rule-box p-5 sm:p-6 bg-[var(--paper-tint)] space-y-5" style={{ top: "calc(var(--nav-h) + 24px)" }}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-xs uppercase tracking-[0.14em] text-[#c03f13] mb-1">
                  Case Dossier
                </p>
                <h2 className="font-display font-extrabold uppercase text-3xl leading-[0.88]">
                  Project Brief
                </h2>
              </div>
              <PostageStamp className="w-16 shrink-0" />
            </div>

            <div className="border-t border-[var(--rule-faint)] pt-4 space-y-3">
              <p className="font-display uppercase text-xs tracking-[0.12em] opacity-70">
                Deliverables
              </p>
              <div className="flex flex-wrap gap-2">
                {project.deliverables.map((d) => (
                  <span
                    key={d}
                    className="text-xs font-body px-2.5 py-1 border border-[#1d1d1b] bg-[var(--paper-base)]"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              data-cursor="WRITE"
              onClick={() => openContact(`Specimen Inquiry: ${project.title}`)}
              className="w-full py-3 px-4 min-h-[48px] bg-[#1d1d1b] text-[#cdc6be] font-display font-extrabold uppercase text-base tracking-[0.08em] hover:bg-[#c03f13] hover:text-white transition-colors"
            >
              {project.liveLabel} →
            </button>
          </aside>

          {/* Right narrative + inline contact sheet grid */}
          <div className="lg:col-span-8 space-y-8 min-w-0">
            <p className="dropcap font-editorial text-[clamp(1.45rem,2.6vw,2.2rem)] leading-[1.3]">
              {project.summary}
            </p>

            <div className="space-y-4 font-body text-base sm:text-lg leading-[1.62] opacity-90 max-w-[65ch]">
              {project.storyParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Inline clickable plate thumbnails */}
            <div className="pt-4 border-t border-[var(--rule-mid)]">
              <p className="font-display font-extrabold uppercase text-xs tracking-[0.14em] opacity-75 mb-4">
                Archive Contact Sheet · Tap any plate to inspect
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.galleryImages.map((plate, pIdx) => (
                  <button
                    key={plate.caption}
                    type="button"
                    data-cursor="OPEN"
                    onClick={() => openPlate(pIdx)}
                    className="group text-left border border-[#1d1d1b] bg-[var(--paper-tint)] overflow-hidden"
                  >
                    <div className="aspect-[16/10] overflow-hidden border-b border-[var(--rule-faint)] bg-[#beb5ab]">
                      <img
                        src={plate.src}
                        alt={plate.caption}
                        width={640}
                        height={400}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        style={{
                          objectPosition: plate.objectPosition ?? "center center",
                          ...(plate.imageFilter
                            ? { ["--tone-filter" as string]: plate.imageFilter }
                            : {}),
                        }}
                      />
                    </div>
                    <p className="p-3 font-body text-xs sm:text-sm opacity-85">
                      {plate.caption}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Previous / Next Edition Strip */}
        <section
          aria-label="Adjacent editions"
          className="safe-px border-t border-[var(--rule-mid)] py-10 grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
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
            className="group border border-[#1d1d1b] p-4 sm:p-5 bg-[var(--paper-tint)] hover:bg-[var(--paper-deep)] transition-colors flex flex-col justify-between gap-2 min-h-[112px]"
          >
            <span className="font-display text-xs uppercase tracking-[0.14em] opacity-70">
              ← Previous Edition
            </span>
            <span className="font-display font-extrabold uppercase text-2xl sm:text-3xl leading-[0.9] group-hover:text-[#c03f13] transition-colors">
              {prevProject.title}
            </span>
          </a>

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
            className="group border border-[#1d1d1b] p-4 sm:p-5 bg-[var(--paper-tint)] hover:bg-[var(--paper-deep)] transition-colors flex flex-col justify-between gap-2 sm:text-right min-h-[112px]"
          >
            <span className="font-display text-xs uppercase tracking-[0.14em] opacity-70">
              Next Edition →
            </span>
            <span className="font-display font-extrabold uppercase text-2xl sm:text-3xl leading-[0.9] group-hover:text-[#c03f13] transition-colors">
              {nextProject.title}
            </span>
          </a>
        </section>

        <DispatchBanner />
        <Footer />
      </main>

      <GalleryDrawer
        open={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        title={project.title}
        items={project.galleryImages}
        initialIndex={galleryIndex}
      />
    </div>
  );
}
