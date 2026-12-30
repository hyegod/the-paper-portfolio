import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useTransition } from "../context/TransitionContext";
import type { ProjectItem } from "../data/portfolio";

interface InteractiveShowcaseProps {
  projects: ProjectItem[];
}

const FILTERS = ["All", "Editorial", "Digital", "Brand", "WebGL"] as const;
type FilterKey = (typeof FILTERS)[number];

function matchesFilter(project: ProjectItem, filter: FilterKey): boolean {
  if (filter === "All") return true;
  const hay = `${project.categories.join(" ")} ${project.role}`.toLowerCase();
  return hay.includes(filter.toLowerCase());
}

/**
 * Original Split-Ledger Folio Desk.
 * Desktop (lg+): interactive numbered ledger + sticky preview stage.
 * Tablet (md): balanced 2-column editorial grid.
 * Phone (<md): crisp 1-column archival stack.
 */
export function InteractiveShowcase({ projects }: InteractiveShowcaseProps) {
  const { navigateWithCurtain } = useTransition();
  const [filter, setFilter] = useState<FilterKey>("All");
  const filtered = useMemo(
    () => projects.filter((p) => matchesFilter(p, filter)),
    [projects, filter],
  );
  const displayList = filtered.length > 0 ? filtered : projects;
  const [activeSlug, setActiveSlug] = useState<string>(displayList[0]?.slug ?? "");
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!displayList.some((p) => p.slug === activeSlug)) {
      setActiveSlug(displayList[0]?.slug ?? "");
    }
  }, [displayList, activeSlug]);

  const activeProject = displayList.find((p) => p.slug === activeSlug) ?? displayList[0];

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !activeProject) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      stage,
      { opacity: 0.25, y: 10 },
      { opacity: 1, y: 0, duration: 0.42, ease: "expo.out", clearProps: "transform,opacity" },
    );
  }, [activeProject?.slug]);

  const openProject = (proj: ProjectItem) => {
    void navigateWithCurtain(`/work/${proj.slug}`, {
      color: "#1d1d1b",
      image: proj.heroImage,
    });
  };

  return (
    <section
      aria-label="Selected editions ledger"
      className="w-full py-10 md:py-14 safe-px border-t"
      style={{ borderColor: "var(--rule-mid)" }}
    >
      {/* Section Header + Scrollable Filter Pills */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[var(--rule-strong)]">
        <div className="min-w-0">
          <p className="font-body text-xs uppercase tracking-[0.14em] opacity-75 mb-1">
            Front Desk · Curated Folio
          </p>
          <div className="flex items-baseline gap-3 flex-wrap">
            <h2
              data-reveal="mask"
              className="font-display font-extrabold uppercase text-[clamp(2.2rem,5.4vw,4.4rem)] leading-[0.88]"
            >
              Selected Editions
            </h2>
            <span className="font-body text-sm opacity-70">
              ({String(displayList.length).padStart(2, "0")})
            </span>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter editions by discipline"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mb-1 max-w-full"
        >
          {FILTERS.map((key) => {
            const selected = filter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(key)}
                className="px-3.5 min-h-[44px] border font-display font-extrabold uppercase text-xs sm:text-sm tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors"
                style={{
                  borderColor: "var(--ink-primary)",
                  backgroundColor: selected ? "var(--ink-primary)" : "transparent",
                  color: selected ? "var(--paper-base)" : "var(--ink-primary)",
                }}
              >
                {key}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop (lg+): Split-Ledger + Sticky Specimen Preview Stage */}
      <div className="hidden lg:grid grid-cols-12 gap-8 pt-8 items-start">
        <div className="col-span-5 divide-y divide-[var(--rule-mid)] border-b border-[var(--rule-mid)]">
          {displayList.map((proj, idx) => {
            const active = activeProject?.slug === proj.slug;
            return (
              <button
                key={proj.slug}
                type="button"
                data-cursor="VIEW"
                onMouseEnter={() => setActiveSlug(proj.slug)}
                onFocus={() => setActiveSlug(proj.slug)}
                onClick={() => openProject(proj)}
                className="w-full text-left py-4 px-3 flex items-center justify-between gap-4 transition-colors min-h-[76px]"
                style={{
                  backgroundColor: active ? "var(--paper-deep)" : "transparent",
                  borderLeft: active ? "4px solid var(--accent-vermilion)" : "4px solid transparent",
                }}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="font-body text-xs opacity-60 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display font-extrabold uppercase text-2xl xl:text-3xl leading-none truncate">
                      {proj.title}
                    </span>
                    {proj.isNew && <span className="badge-new">New</span>}
                  </div>
                  <p className="font-body text-xs uppercase tracking-[0.08em] opacity-70 mt-1.5 pl-6">
                    {proj.categories.join(" · ")}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-body text-sm opacity-75">{proj.year}</span>
                  <span
                    aria-hidden="true"
                    className="font-display text-xl transition-transform duration-300"
                    style={{
                      transform: active ? "translateX(3px)" : "translateX(0)",
                      color: active ? "var(--accent-vermilion)" : "inherit",
                    }}
                  >
                    →
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="col-span-7 sticky" style={{ top: "calc(var(--nav-h) + 24px)" }}>
          {activeProject && (
            <div ref={stageRef} className="double-rule-box p-4 sm:p-5 bg-[var(--paper-tint)]">
              <div className="flex items-center justify-between text-[11px] font-display uppercase tracking-[0.14em] opacity-75 mb-3">
                <span>
                  FIG. {String(displayList.indexOf(activeProject) + 1).padStart(2, "0")} · {activeProject.client}
                </span>
                <span>© {activeProject.year}</span>
              </div>

              <a
                href={`/work/${activeProject.slug}`}
                data-cursor="VIEW"
                onClick={(e) => {
                  e.preventDefault();
                  openProject(activeProject);
                }}
                className="group block border border-[#1d1d1b] overflow-hidden aspect-[16/10] bg-[#beb5ab] mb-4"
              >
                <img
                  src={activeProject.heroImage}
                  alt={activeProject.title}
                  width={960}
                  height={600}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  style={{
                    objectPosition: activeProject.objectPosition ?? "center center",
                    ...(activeProject.imageFilter
                      ? { ["--tone-filter" as string]: activeProject.imageFilter }
                      : {}),
                  }}
                />
              </a>

              <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-display font-extrabold uppercase text-3xl leading-[0.9] mb-2">
                    {activeProject.title}
                  </h3>
                  <p className="font-body text-sm xl:text-base leading-[1.48] opacity-85 max-w-[52ch]">
                    {activeProject.summary}
                  </p>
                </div>

                <a
                  href={`/work/${activeProject.slug}`}
                  data-cursor="VIEW"
                  onClick={(e) => {
                    e.preventDefault();
                    openProject(activeProject);
                  }}
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] bg-[#1d1d1b] text-[#cdc6be] font-display font-extrabold uppercase text-sm tracking-[0.1em] hover:bg-[#c03f13] hover:text-white transition-colors"
                >
                  <span>Read Study</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tablet (md) 2-column grid & Phone (<md) 1-column stack */}
      <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
        {displayList.map((proj, idx) => (
          <a
            key={proj.slug}
            href={`/work/${proj.slug}`}
            onClick={(e) => {
              e.preventDefault();
              openProject(proj);
            }}
            className="group flex flex-col border border-[#1d1d1b] bg-[var(--paper-tint)] overflow-hidden"
          >
            <div className="border-b border-[#1d1d1b] overflow-hidden aspect-[16/10] bg-[#beb5ab] relative">
              <img
                src={proj.thumbImage}
                alt={proj.title}
                width={640}
                height={400}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{
                  objectPosition: proj.objectPosition ?? "center center",
                  ...(proj.imageFilter ? { ["--tone-filter" as string]: proj.imageFilter } : {}),
                }}
              />
              <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#1d1d1b] text-[#cdc6be] font-display font-extrabold text-[11px] tracking-widest">
                NO. {String(idx + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="font-display font-extrabold uppercase text-2xl leading-[0.9] group-hover:text-[#c03f13] transition-colors">
                    {proj.title}
                  </h3>
                  {proj.isNew && <span className="badge-new">New</span>}
                </div>
                <p className="font-body text-xs uppercase tracking-[0.08em] opacity-70 mb-2">
                  {proj.categories.join(" · ")} · {proj.year}
                </p>
                <p className="font-body text-sm leading-[1.45] opacity-85 line-clamp-3">
                  {proj.summary}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 font-display font-extrabold uppercase text-sm tracking-wider pt-2 border-t border-[var(--rule-faint)]">
                <span>Read Case Study</span>
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* Direct Link to Full Archive */}
      <div className="pt-8 flex justify-end">
        <a
          href="/work"
          data-cursor="OPEN"
          onClick={(e) => {
            e.preventDefault();
            void navigateWithCurtain("/work", { color: "#cdc6be", horizontal: true });
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] border border-[#1d1d1b] font-display font-extrabold uppercase text-sm tracking-[0.1em] hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors"
        >
          <span>View Full Archive</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
