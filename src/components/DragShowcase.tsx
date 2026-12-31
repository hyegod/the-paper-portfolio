import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useTransition } from "../context/TransitionContext";
import type { ProjectItem } from "../data/portfolio";

interface DragShowcaseProps {
  projects: ProjectItem[];
  centerTitle?: string;
  centerSubtitle?: string;
  tip?: string;
  compact?: boolean;
}

/**
 * Vintage 3-column broadsheet drag showcase.
 * Desktop (lg+): pure typographic center column + subtle borderless folio controls + pointer-drag inertia.
 * Tablet (md): clean header above balanced 2-column grid.
 * Phone (<md): compact header above horizontal touch-snap track.
 */
export function DragShowcase({
  projects,
  centerTitle = "All Work!",
  centerSubtitle = "A featured selection of recent specimen works.",
  tip = "TIP! Drag sideways to navigate",
  compact = false,
}: DragShowcaseProps) {
  const { navigateWithCurtain } = useTransition();
  const [offset, setOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const leftCardRef = useRef<HTMLDivElement | null>(null);
  const rightCardRef = useRef<HTMLDivElement | null>(null);
  const dragState = useRef<{ active: boolean; startX: number; deltaX: number }>({
    active: false,
    startX: 0,
    deltaX: 0,
  });
  const didDragRef = useRef(false);
  const lastDirRef = useRef<1 | -1>(1);
  const mountedRef = useRef(false);

  const safeProjects = projects.length >= 2 ? projects : [...projects, ...projects];
  const pairCount = Math.max(1, Math.floor(safeProjects.length / 2));
  const leftProject = safeProjects[(offset * 2) % safeProjects.length];
  const rightProject = safeProjects[(offset * 2 + 1) % safeProjects.length];

  const handleNext = () => {
    lastDirRef.current = 1;
    setOffset((v) => (v + 1) % pairCount);
  };

  const handlePrev = () => {
    lastDirRef.current = -1;
    setOffset((v) => (v - 1 + pairCount) % pairCount);
  };

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = [leftCardRef.current, rightCardRef.current].filter(Boolean) as HTMLElement[];
    if (!nodes.length) return;
    gsap.fromTo(
      nodes,
      { x: lastDirRef.current * 36, opacity: 0.2 },
      { x: 0, opacity: 1, duration: 0.56, ease: "expo.out", stagger: 0.04, clearProps: "transform,opacity" },
    );
  }, [offset]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pairCount <= 1 || e.pointerType !== "mouse" || e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;
    dragState.current = { active: true, startX: e.clientX, deltaX: 0 };
    didDragRef.current = false;
    setIsDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const dx = e.clientX - dragState.current.startX;
    dragState.current.deltaX = dx;
    if (Math.abs(dx) > 8) didDragRef.current = true;
    const damped = gsap.utils.clamp(-76, 76, dx * 0.36);
    const nodes = [leftCardRef.current, rightCardRef.current].filter(Boolean) as HTMLElement[];
    if (nodes.length) gsap.set(nodes, { x: damped });
  };

  const finishDrag = () => {
    if (!dragState.current.active) return;
    const dx = dragState.current.deltaX;
    dragState.current.active = false;
    dragState.current.deltaX = 0;
    setIsDragging(false);

    const nodes = [leftCardRef.current, rightCardRef.current].filter(Boolean) as HTMLElement[];
    if (dx < -54) {
      handleNext();
    } else if (dx > 54) {
      handlePrev();
    } else if (nodes.length) {
      gsap.to(nodes, { x: 0, duration: 0.48, ease: "elastic.out(1, 0.65)", clearProps: "transform" });
    }

    window.setTimeout(() => {
      didDragRef.current = false;
    }, 60);
  };

  const openProject = (proj: ProjectItem) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    void navigateWithCurtain(`/work/${proj.slug}`, {
      color: "#1d1d1b",
      image: proj.heroImage,
    });
  };

  const tipLead = tip.split("!")[0];
  const tipRest = tip.split("!").slice(1).join("!").trim();

  return (
    <section
      aria-label={centerTitle}
      className={`w-full safe-px ${compact ? "py-4 md:py-5 lg:py-4" : "py-7 md:py-9"}`}
    >
      {/* Desktop (lg+): Classic 3-column broadsheet showcase with pure typographic center */}
      <div
        data-cursor={pairCount > 1 ? "DRAG" : undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerLeave={finishDrag}
        onPointerCancel={finishDrag}
        className={`hidden lg:grid grid-cols-12 gap-6 items-stretch select-none ${
          pairCount > 1 ? (isDragging ? "cursor-grabbing" : "cursor-grab") : ""
        }`}
      >
        <div ref={leftCardRef} className="col-span-4">
          <ShowcaseCard project={leftProject} compact={compact} onOpen={() => openProject(leftProject)} />
        </div>

        <div
          className="col-span-4 flex flex-col items-center justify-center text-center px-6 border-x"
          style={{ borderColor: "var(--rule-mid)" }}
        >
          <a
            href="/work"
            data-cursor="OPEN"
            onClick={(e) => {
              e.preventDefault();
              if (didDragRef.current) return;
              void navigateWithCurtain("/work", { color: "#1d1d1b", horizontal: true });
            }}
            className="font-display font-extrabold uppercase text-[clamp(2.8rem,3.8vw,4.2rem)] leading-[0.86] hover:text-[#c03f13] transition-colors mb-2.5"
          >
            {centerTitle}
          </a>
          <p className="font-editorial text-[clamp(1.55rem,2.2vw,2.25rem)] leading-[1.08] max-w-[15ch] mb-4">
            {centerSubtitle}
          </p>
          <p className="text-xs font-body tracking-wide opacity-80">
            <strong className="font-display uppercase tracking-wider text-sm mr-1">
              {tipLead}!
            </strong>
            {tipRest}
          </p>
          {pairCount > 1 && (
            <div className="flex items-center justify-center gap-2 mt-1.5">
              <button
                type="button"
                data-cursor=""
                onClick={handlePrev}
                aria-label="Previous showcase pair"
                className="w-11 h-11 flex items-center justify-center bg-transparent border-0 text-lg opacity-65 hover:opacity-100 hover:text-[#c03f13] transition-colors"
              >
                ‹
              </button>
              <span className="font-display text-xs tracking-[0.16em] opacity-60">
                {String(offset + 1).padStart(2, "0")} / {String(pairCount).padStart(2, "0")}
              </span>
              <button
                type="button"
                data-cursor=""
                onClick={handleNext}
                aria-label="Next showcase pair"
                className="w-11 h-11 flex items-center justify-center bg-transparent border-0 text-lg opacity-65 hover:opacity-100 hover:text-[#c03f13] transition-colors"
              >
                ›
              </button>
            </div>
          )}
        </div>

        <div ref={rightCardRef} className="col-span-4">
          <ShowcaseCard project={rightProject} compact={compact} onOpen={() => openProject(rightProject)} />
        </div>
      </div>

      {/* Tablet (md): Centered title above crisp 2-column pair */}
      <div className="hidden md:block lg:hidden">
        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[var(--rule-mid)]">
          <div className="flex items-baseline gap-4 min-w-0">
            <a
              href="/work"
              onClick={(e) => {
                e.preventDefault();
                void navigateWithCurtain("/work", { color: "#1d1d1b", horizontal: true });
              }}
              className="font-display font-extrabold uppercase text-4xl leading-none hover:text-[#c03f13] transition-colors shrink-0"
            >
              {centerTitle}
            </a>
            <p className="font-editorial text-xl opacity-85 truncate">{centerSubtitle}</p>
          </div>
          {pairCount > 1 && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous showcase pair"
                className="w-11 h-11 border border-[var(--rule-mid)] flex items-center justify-center hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next showcase pair"
                className="w-11 h-11 border border-[var(--rule-mid)] flex items-center justify-center hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors"
              >
                ›
              </button>
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-6">
          <ShowcaseCard project={leftProject} onOpen={() => openProject(leftProject)} />
          <ShowcaseCard project={rightProject} onOpen={() => openProject(rightProject)} />
        </div>
      </div>

      {/* Phone (<md): Compact header + horizontal touch-snap track */}
      <div className="md:hidden">
        <div className="flex items-baseline justify-between mb-3 pb-2 border-b border-[var(--rule-mid)]">
          <h2 className="font-display text-3xl uppercase leading-none">{centerTitle}</h2>
          <a
            href="/work"
            onClick={(e) => {
              e.preventDefault();
              void navigateWithCurtain("/work", { color: "#1d1d1b", horizontal: true });
            }}
            className="text-xs font-display font-extrabold uppercase tracking-wider underline underline-offset-4 min-h-[44px] inline-flex items-center"
          >
            View All →
          </a>
        </div>
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2">
          {safeProjects.slice(0, 4).map((proj) => (
            <div key={proj.slug} className="w-[84vw] max-w-[300px] shrink-0 snap-start">
              <ShowcaseCard project={proj} onOpen={() => openProject(proj)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ShowcaseCard({
  project,
  compact = false,
  onOpen,
}: {
  project: ProjectItem;
  compact?: boolean;
  onOpen: () => void;
}) {
  return (
    <a
      href={`/work/${project.slug}`}
      data-cursor="VIEW"
      draggable={false}
      onClick={(e) => {
        e.preventDefault();
        onOpen();
      }}
      className="group block h-full"
    >
      <div
        className={`plate-frame border border-[#1d1d1b] bg-[#beb5ab] ${
          compact ? "aspect-[21/10] mb-2.5" : "aspect-[16/9] mb-3"
        }`}
      >
        <div className="plate-zoom">
          <img
            src={project.thumbImage}
            alt={project.title}
            width={640}
            height={360}
            draggable={false}
            className="w-full h-full object-cover"
            style={{
              objectPosition: project.objectPosition ?? "center center",
              ...(project.imageFilter ? { ["--tone-filter" as string]: project.imageFilter } : {}),
            }}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 mb-1">
        <h3 className="font-display font-extrabold text-[clamp(1.25rem,1.55vw,1.6rem)] leading-none uppercase group-hover:text-[#c03f13] transition-colors">
          {project.shortTitle}
        </h3>
        {project.isNew && <span className="badge-new">New</span>}
      </div>
      <p
        className={`font-body text-[13px] md:text-[14.5px] leading-[1.4] opacity-85 ${
          compact ? "line-clamp-2" : "line-clamp-3"
        }`}
      >
        {project.summary}
      </p>
    </a>
  );
}
