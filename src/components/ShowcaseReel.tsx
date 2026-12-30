import { useEffect, useRef, useState } from "react";
import { useTransition } from "../context/TransitionContext";
import type { ProjectItem } from "../data/portfolio";

interface ShowcaseReelProps {
  projects: ProjectItem[];
  title?: string;
}

/**
 * Original Darkroom Contact Sheet Strip.
 * Native touch swipe on phones/tablets + pointer drag-scroll & arrow controls on desktop.
 */
export function ShowcaseReel({
  projects,
  title = "Contact Sheet · Archive Plates",
}: ShowcaseReelProps) {
  const { navigateWithCurtain } = useTransition();
  const railRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ active: boolean; startX: number; scrollStart: number; moved: boolean }>({
    active: false,
    startX: 0,
    scrollStart: 0,
    moved: false,
  });
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const rail = railRef.current;
    const bar = progressRef.current;
    if (!rail || !bar) return;

    const update = () => {
      const max = Math.max(1, rail.scrollWidth - rail.clientWidth);
      const ratio = Math.min(1, Math.max(0, rail.scrollLeft / max));
      bar.style.transform = `scaleX(${Math.max(0.08, ratio)})`;
    };
    update();
    rail.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      rail.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [projects.length]);

  const scrollByStep = (dir: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const step = Math.max(240, Math.round(rail.clientWidth * 0.72));
    rail.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!rail || e.pointerType !== "mouse" || e.button !== 0) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      scrollStart: rail.scrollLeft,
      moved: false,
    };
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!dragRef.current.active || !rail) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 8) dragRef.current.moved = true;
    rail.scrollLeft = dragRef.current.scrollStart - dx * 1.1;
  };

  const finishDrag = () => {
    dragRef.current.active = false;
    setDragging(false);
    window.setTimeout(() => {
      dragRef.current.moved = false;
    }, 60);
  };

  return (
    <section
      aria-label={title}
      className="w-full py-10 md:py-14 border-t"
      style={{ borderColor: "var(--rule-mid)" }}
    >
      <div className="safe-px flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="min-w-0">
          <p className="font-body text-xs uppercase tracking-[0.14em] opacity-75">
            Horizontal Proof Strip
          </p>
          <h2 className="font-display font-extrabold uppercase text-[clamp(1.9rem,4vw,3.1rem)] leading-[0.9] mt-0.5">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            aria-label="Scroll contact sheet left"
            className="w-11 h-11 border border-[#1d1d1b] flex items-center justify-center hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors font-display text-lg"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollByStep(1)}
            aria-label="Scroll contact sheet right"
            className="w-11 h-11 border border-[#1d1d1b] flex items-center justify-center hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors font-display text-lg"
          >
            →
          </button>
        </div>
      </div>

      {/* Scrollable proof rail */}
      <div
        ref={railRef}
        data-cursor="DRAG"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerLeave={finishDrag}
        onPointerCancel={finishDrag}
        className={`flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar safe-px pb-3 select-none ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {projects.map((proj, idx) => (
          <a
            key={proj.slug}
            href={`/work/${proj.slug}`}
            draggable={false}
            data-cursor="VIEW"
            onClick={(e) => {
              e.preventDefault();
              if (dragRef.current.moved) {
                dragRef.current.moved = false;
                return;
              }
              void navigateWithCurtain(`/work/${proj.slug}`, {
                color: "#1d1d1b",
                image: proj.heroImage,
              });
            }}
            className="group shrink-0 snap-start w-[82vw] max-w-[276px] sm:w-[320px] sm:max-w-none lg:w-[360px] flex flex-col border border-[#1d1d1b] bg-[var(--paper-tint)]"
          >
            <div className="flex items-center justify-between px-3 py-1.5 border-b border-[var(--rule-faint)] text-[11px] font-display uppercase tracking-[0.12em]">
              <span>PLATE {String(idx + 1).padStart(2, "0")}</span>
              <span className="opacity-70">{proj.year}</span>
            </div>
            <div className="overflow-hidden aspect-[4/3] bg-[#beb5ab]">
              <img
                src={proj.thumbImage}
                alt={proj.title}
                width={480}
                height={360}
                draggable={false}
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                style={{
                  objectPosition: proj.objectPosition ?? "center center",
                  ...(proj.imageFilter ? { ["--tone-filter" as string]: proj.imageFilter } : {}),
                }}
              />
            </div>
            <div className="p-3.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-display font-extrabold uppercase text-xl leading-none truncate group-hover:text-[#c03f13] transition-colors">
                  {proj.shortTitle}
                </h3>
                <p className="font-body text-xs opacity-70 truncate mt-1">
                  {proj.categories.join(" · ")}
                </p>
              </div>
              {proj.isNew && <span className="badge-new">New</span>}
            </div>
          </a>
        ))}
      </div>

      {/* Scroll Progress Hairline */}
      <div className="safe-px mt-3">
        <div className="h-[2px] w-full bg-[rgba(29,29,27,0.16)] overflow-hidden">
          <div
            ref={progressRef}
            className="h-full w-full origin-left"
            style={{ backgroundColor: "var(--accent-vermilion)", transform: "scaleX(0.12)" }}
          />
        </div>
      </div>
    </section>
  );
}
