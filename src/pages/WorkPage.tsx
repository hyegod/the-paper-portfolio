import { useEffect, useMemo, useRef, useState } from "react";
import { NewspaperNav } from "../components/NewspaperNav";
import { PostageStamp } from "../components/PostageStamp";
import { DispatchBanner } from "../components/DispatchBanner";
import { Footer } from "../components/Footer";
import { useTransition } from "../context/TransitionContext";
import { PROFILE, PROJECTS } from "../data/portfolio";
import type { ProjectItem } from "../data/portfolio";
import { useLenis } from "../lib/useLenis";
import { useEditorialMotion } from "../lib/useEditorialMotion";

const CATEGORIES = ["All", "Editorial", "Digital", "Brand", "Audio", "WebGL"] as const;
type CategoryKey = (typeof CATEGORIES)[number];

function matchesCategory(project: ProjectItem, cat: CategoryKey): boolean {
  if (cat === "All") return true;
  const hay = `${project.categories.join(" ")} ${project.role}`.toLowerCase();
  return hay.includes(cat.toLowerCase());
}

/**
 * Original Dual-Mode Archival Catalog (GRID & LEDGER views).
 * Fully responsive from 320px single column through tablet 2-col and asymmetric desktop magazine grid.
 */
export function WorkPage() {
  useLenis({ orientation: "vertical" });
  const { navigateWithCurtain } = useTransition();
  const mainRef = useRef<HTMLElement | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "ledger">("grid");
  const [category, setCategory] = useState<CategoryKey>("All");
  const [previewSlug, setPreviewSlug] = useState<string>(PROJECTS[0].slug);

  useEditorialMotion(mainRef, [viewMode, category]);

  useEffect(() => {
    document.title = `Archive : ${PROFILE.paperTitle}`;
  }, []);

  const filtered = useMemo(
    () => PROJECTS.filter((p) => matchesCategory(p, category)),
    [category],
  );
  const activePreview =
    filtered.find((p) => p.slug === previewSlug) ?? filtered[0] ?? PROJECTS[0];

  const openProject = (proj: ProjectItem) => {
    void navigateWithCurtain(`/work/${proj.slug}`, {
      color: "#1d1d1b",
      image: proj.heroImage,
    });
  };

  return (
    <div className="min-h-[100dvh]">
      <NewspaperNav />

      <main ref={mainRef} id="main-content" className="w-full overflow-x-clip">
        {/* Archive Header Banner */}
        <section className="safe-px pt-5 sm:pt-7 pb-6 border-b border-[var(--rule-strong)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
            <div className="lg:col-span-9 min-w-0">
              <p className="font-body text-xs uppercase tracking-[0.14em] opacity-75 mb-2">
                {PROFILE.editionLabel} · {String(filtered.length).padStart(2, "0")} of {PROJECTS.length} Editions
              </p>
              <div className="masthead-banner w-full">
                <h1
                  className="w-full text-center font-display font-extrabold uppercase tracking-[-0.025em] leading-[0.9]"
                  style={{ fontSize: "clamp(2.5rem, 12.5vw, 11rem)" }}
                >
                  Archive Index
                </h1>
              </div>
            </div>

            <div className="lg:col-span-3 flex items-center lg:flex-col lg:items-end justify-between gap-4">
              <PostageStamp className="w-16 sm:w-20 lg:w-24 shrink-0" />
              <p className="font-body text-sm leading-[1.45] opacity-85 lg:text-right max-w-[28ch]">
                Browse specimen editions in magazine grid view or compact archival ledger rows.
              </p>
            </div>
          </div>

          {/* Filter Pills & Grid/Ledger Toggle */}
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Filter archive projects"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mb-1 max-w-full"
            >
              {CATEGORIES.map((cat) => {
                const selected = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setCategory(cat)}
                    className="px-3.5 min-h-[44px] border font-display font-extrabold uppercase text-xs sm:text-sm tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors"
                    style={{
                      borderColor: "var(--ink-primary)",
                      backgroundColor: selected ? "var(--ink-primary)" : "transparent",
                      color: selected ? "var(--paper-base)" : "var(--ink-primary)",
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex border border-[#1d1d1b] self-start sm:self-auto shrink-0">
              <button
                type="button"
                aria-pressed={viewMode === "grid"}
                onClick={() => setViewMode("grid")}
                className="px-4 min-h-[44px] font-display font-extrabold uppercase text-xs tracking-[0.12em] transition-colors"
                style={{
                  backgroundColor: viewMode === "grid" ? "var(--ink-primary)" : "transparent",
                  color: viewMode === "grid" ? "var(--paper-base)" : "var(--ink-primary)",
                }}
              >
                Grid
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "ledger"}
                onClick={() => setViewMode("ledger")}
                className="px-4 min-h-[44px] border-l border-[#1d1d1b] font-display font-extrabold uppercase text-xs tracking-[0.12em] transition-colors"
                style={{
                  backgroundColor: viewMode === "ledger" ? "var(--ink-primary)" : "transparent",
                  color: viewMode === "ledger" ? "var(--paper-base)" : "var(--ink-primary)",
                }}
              >
                Ledger
              </button>
            </div>
          </div>
        </section>

        {/* Archive Content */}
        <section aria-label="Archive entries" className="safe-px py-8 md:py-12">
          {filtered.length === 0 ? (
            <div className="py-12 text-center border border-dashed border-[#1d1d1b] p-6">
              <p className="font-editorial text-2xl mb-4">
                No specimen editions match this discipline.
              </p>
              <button
                type="button"
                onClick={() => setCategory("All")}
                className="px-5 py-2.5 min-h-[44px] bg-[#1d1d1b] text-[#cdc6be] font-display font-extrabold uppercase text-sm tracking-widest"
              >
                Reset Filter
              </button>
            </div>
          ) : viewMode === "grid" ? (
            <div
              data-reveal="stagger"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6"
            >
              {filtered.map((project, idx) => {
                // Rhythmic magazine hierarchy on desktop: lead pair 7/5, then 3-up (4/4/4)
                const lgSpan =
                  idx === 0 ? "lg:col-span-7" : idx === 1 ? "lg:col-span-5" : "lg:col-span-4";
                return (
                  <a
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    data-stagger-item
                    data-cursor="VIEW"
                    onClick={(e) => {
                      e.preventDefault();
                      openProject(project);
                    }}
                    className={`${lgSpan} group flex flex-col border border-[#1d1d1b] bg-[var(--paper-tint)] overflow-hidden`}
                  >
                    <div className="relative border-b border-[#1d1d1b] overflow-hidden aspect-[16/10] bg-[#beb5ab]">
                      <img
                        src={project.thumbImage}
                        alt={project.title}
                        width={720}
                        height={450}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                        style={{
                          objectPosition: project.objectPosition ?? "center center",
                          ...(project.imageFilter
                            ? { ["--tone-filter" as string]: project.imageFilter }
                            : {}),
                        }}
                      />
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#1d1d1b] text-[#cdc6be] font-display font-extrabold text-[11px] tracking-[0.12em]">
                        NO. {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl leading-[0.88] group-hover:text-[#c03f13] transition-colors">
                            {project.title}
                          </h2>
                          {project.isNew && <span className="badge-new">New</span>}
                        </div>
                        <p className="font-body text-xs uppercase tracking-[0.08em] opacity-70 mb-2">
                          {project.categories.join(" · ")} · {project.year}
                        </p>
                        <p className="font-body text-sm leading-[1.48] opacity-85 line-clamp-3">
                          {project.summary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[var(--rule-faint)] flex items-center justify-between text-sm font-display font-extrabold uppercase tracking-[0.08em]">
                        <span>Open Case Study</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 divide-y divide-[var(--rule-strong)] border-y border-[var(--rule-strong)]">
                {filtered.map((project, idx) => {
                  const active = activePreview.slug === project.slug;
                  return (
                    <a
                      key={project.slug}
                      href={`/work/${project.slug}`}
                      data-cursor="VIEW"
                      onMouseEnter={() => setPreviewSlug(project.slug)}
                      onFocus={() => setPreviewSlug(project.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        openProject(project);
                      }}
                      className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 py-4 px-3 transition-colors min-h-[64px]"
                      style={{
                        backgroundColor: active ? "var(--paper-deep)" : "transparent",
                      }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-body text-xs opacity-60 w-6 shrink-0">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display font-extrabold uppercase text-2xl sm:text-3xl leading-[0.9] group-hover:text-[#c03f13] transition-colors truncate">
                          {project.title}
                        </span>
                        {project.isNew && <span className="badge-new">New</span>}
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 pl-9 sm:pl-0 shrink-0">
                        <span className="font-body text-xs uppercase tracking-[0.08em] opacity-70">
                          {project.categories.join(" · ")}
                        </span>
                        <span className="font-body text-sm opacity-80">{project.year}</span>
                        <span
                          aria-hidden="true"
                          className="font-display text-xl transition-transform duration-300 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>

              <div className="hidden lg:block lg:col-span-4 sticky" style={{ top: "calc(var(--nav-h) + 24px)" }}>
                <div className="double-rule-box p-4 bg-[var(--paper-tint)]">
                  <div className="border border-[#1d1d1b] overflow-hidden aspect-[4/3] bg-[#beb5ab] mb-3">
                    <img
                      key={activePreview.slug}
                      src={activePreview.thumbImage}
                      alt={activePreview.title}
                      className="w-full h-full object-cover plate-crossfade"
                      style={{
                        objectPosition: activePreview.objectPosition ?? "center center",
                        ...(activePreview.imageFilter
                          ? { ["--tone-filter" as string]: activePreview.imageFilter }
                          : {}),
                      }}
                    />
                  </div>
                  <p className="font-display font-extrabold uppercase text-2xl leading-[0.9]">
                    {activePreview.title}
                  </p>
                  <p className="font-body text-sm leading-[1.45] opacity-85 mt-2">
                    {activePreview.summary}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>

        <DispatchBanner />
        <Footer />
      </main>
    </div>
  );
}
