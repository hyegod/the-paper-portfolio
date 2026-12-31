import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { NewspaperNav } from "../components/NewspaperNav";
import { PostageStamp } from "../components/PostageStamp";
import { FitTextLine } from "../components/FitTextLine";
import { MarqueeCTA } from "../components/MarqueeCTA";
import { Footer } from "../components/Footer";
import { useTransition } from "../context/TransitionContext";
import { PROFILE, PROJECTS } from "../data/portfolio";
import { useLenis } from "../lib/useLenis";

const SPINE_CLOSED_W = 94;
const END_PANEL_W = 360;

function getOpenSpineWidth(): number {
  if (typeof window === "undefined") return 480;
  return Math.round(Math.min(500, Math.max(410, window.innerWidth * 0.36)));
}

/**
 * Iconic horizontal vertical-spine bookshelf on desktop (lg+).
 * Clicking any spine (or using ArrowLeft/ArrowRight) expands it AND smoothly glides it
 * into the center of the viewport so users never have to manually scroll right first.
 * Tablet (md): 2-column broadsheet plate grid. Phone (<md): newspaper thumbnail list.
 */
export function WorkPage() {
  const { navigateWithCurtain } = useTransition();
  const [openSlug, setOpenSlug] = useState<string>(PROJECTS[0].slug);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 1024px)").matches : true,
  );
  const [wrapperEl, setWrapperEl] = useState<HTMLElement | null>(null);
  const [contentEl, setContentEl] = useState<HTMLDivElement | null>(null);
  const introRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const settleTimersRef = useRef<number[]>([]);
  const dragRef = useRef<{ active: boolean; startX: number; scrollStart: number; moved: boolean }>({
    active: false,
    startX: 0,
    scrollStart: 0,
    moved: false,
  });

  useEffect(() => {
    document.title = `Work : ${PROFILE.paperTitle}`;
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const lenisRef = useLenis({
    orientation: "horizontal",
    wrapper: wrapperEl,
    content: contentEl,
    enabled: isDesktop,
  });

  const clearSettleTimers = useCallback(() => {
    settleTimersRef.current.forEach((id) => window.clearTimeout(id));
    settleTimersRef.current = [];
  }, []);

  useEffect(() => clearSettleTimers, [clearSettleTimers]);

  // Smoothly scroll the opened spine into the horizontal center of the desktop bookshelf
  const centerSpineAtIndex = useCallback(
    (targetIdx: number) => {
      if (!wrapperEl || targetIdx < 0) return;
      clearSettleTimers();

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const introW = introRef.current?.offsetWidth ?? 490;
      const openW = getOpenSpineWidth();
      const viewportW = wrapperEl.clientWidth;

      // Exact post-transition geometry: all spines before targetIdx will be closed (SPINE_CLOSED_W)
      const finalLeft = introW + targetIdx * SPINE_CLOSED_W;
      const finalTotalW = introW + (PROJECTS.length - 1) * SPINE_CLOSED_W + openW + END_PANEL_W;
      const finalMaxScroll = Math.max(0, finalTotalW - viewportW);
      const idealScroll = finalLeft + openW / 2 - viewportW / 2;
      const targetScroll = Math.round(Math.min(finalMaxScroll, Math.max(0, idealScroll)));

      const applyScroll = (duration: number) => {
        const lenis = lenisRef.current;
        if (lenis) {
          lenis.resize();
          lenis.scrollTo(targetScroll, {
            immediate: reduced,
            duration,
            easing: (t: number) => 1 - Math.pow(1 - t, 4),
            force: true,
          });
        } else {
          wrapperEl.scrollTo({
            left: targetScroll,
            behavior: reduced ? "auto" : "smooth",
          });
        }
      };

      // Kick off smooth centering immediately, then re-sync Lenis bounds mid/post width transition
      requestAnimationFrame(() => applyScroll(0.85));
      settleTimersRef.current.push(
        window.setTimeout(() => {
          lenisRef.current?.resize();
        }, 240),
        window.setTimeout(() => {
          lenisRef.current?.resize();
          if (Math.abs(wrapperEl.scrollLeft - targetScroll) > 6) {
            applyScroll(0.35);
          }
        }, 540),
      );
    },
    [wrapperEl, lenisRef, clearSettleTimers],
  );

  useEffect(() => {
    if (!isDesktop || !wrapperEl) return;
    const bar = progressBarRef.current;
    const updateProgress = () => {
      if (!bar) return;
      const max = Math.max(1, wrapperEl.scrollWidth - wrapperEl.clientWidth);
      const ratio = Math.min(1, Math.max(0, wrapperEl.scrollLeft / max));
      bar.style.transform = `scaleX(${ratio})`;
    };
    updateProgress();
    wrapperEl.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      wrapperEl.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [isDesktop, wrapperEl, openSlug]);

  // Entrance stagger for desktop spines
  useEffect(() => {
    if (!isDesktop || !contentEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".work-spine-item", {
        y: 34,
        opacity: 0,
        duration: 0.65,
        stagger: 0.042,
        ease: "expo.out",
        clearProps: "transform,opacity",
      });
    }, contentEl);
    return () => ctx.revert();
  }, [isDesktop, contentEl]);

  // Animate newly expanded spine content
  useEffect(() => {
    if (!isDesktop || !openSlug) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const panel = contentEl?.querySelector<HTMLElement>("[data-spine-panel]");
    if (!panel) return;
    gsap.fromTo(
      panel,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.44, ease: "expo.out", clearProps: "transform,opacity" },
    );
  }, [isDesktop, openSlug, contentEl]);

  // Keyboard ArrowLeft/ArrowRight navigation across spines with automatic centering
  useEffect(() => {
    if (!isDesktop) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.tagName === "INPUT" || target?.tagName === "TEXTAREA") return;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const curIdx = PROJECTS.findIndex((p) => p.slug === openSlug);
      const nextIdx =
        curIdx < 0
          ? 0
          : e.key === "ArrowRight"
            ? (curIdx + 1) % PROJECTS.length
            : (curIdx - 1 + PROJECTS.length) % PROJECTS.length;
      setOpenSlug(PROJECTS[nextIdx].slug);
      centerSpineAtIndex(nextIdx);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isDesktop, openSlug, centerSpineAtIndex]);

  const handleToggleSpine = (slug: string, idx: number) => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false;
      return;
    }
    const willOpen = openSlug !== slug;
    setOpenSlug(willOpen ? slug : "");
    if (willOpen) {
      centerSpineAtIndex(idx);
    } else {
      clearSettleTimers();
      settleTimersRef.current.push(
        window.setTimeout(() => lenisRef.current?.resize(), 520),
      );
    }
  };

  const onShelfPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (!wrapperEl || e.pointerType !== "mouse" || e.button !== 0) return;
    if ((e.target as HTMLElement).closest("a, button")) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      scrollStart: wrapperEl.scrollLeft,
      moved: false,
    };
  };

  const onShelfPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!dragRef.current.active || !wrapperEl) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) dragRef.current.moved = true;
    wrapperEl.scrollLeft = dragRef.current.scrollStart - dx * 1.15;
  };

  const onShelfPointerUp = () => {
    dragRef.current.active = false;
    window.setTimeout(() => {
      dragRef.current.moved = false;
    }, 60);
  };

  return (
    <div className="min-h-[100dvh]" style={{ backgroundColor: "var(--paper-base)" }}>
      <NewspaperNav mode="vertical" />

      {isDesktop ? (
        <>
          {/* Vermilion Horizontal Scroll Progress Hairline */}
          <div
            aria-hidden="true"
            className="fixed top-0 right-0 h-[3px] z-30 pointer-events-none"
            style={{ left: "var(--work-rail-w)", backgroundColor: "rgba(29,29,27,0.12)" }}
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left"
              style={{ backgroundColor: "var(--accent-vermilion)", transform: "scaleX(0)" }}
            />
          </div>

          <main
            ref={setWrapperEl}
            id="main-content"
            aria-label="Work archive horizontal bookshelf"
            onPointerDown={onShelfPointerDown}
            onPointerMove={onShelfPointerMove}
            onPointerUp={onShelfPointerUp}
            onPointerLeave={onShelfPointerUp}
            className="h-[100dvh] overflow-x-auto overflow-y-hidden no-scrollbar cursor-grab active:cursor-grabbing"
            style={{ marginLeft: "var(--work-rail-w)" }}
          >
            <div ref={setContentEl} className="flex h-full w-max items-stretch">
              {/* Intro Spread Panel */}
              <section
                ref={introRef}
                className="flex flex-col justify-between h-full px-8 py-8 border-r shrink-0 gap-5"
                style={{ width: "clamp(420px, 34vw, 500px)", borderColor: "var(--rule-mid)" }}
              >
                <div className="space-y-3">
                  <div className="masthead-banner w-full px-3">
                    <FitTextLine
                      as="h1"
                      className="font-display font-extrabold uppercase leading-[0.84]"
                      maxSize={132}
                    >
                      Featured
                    </FitTextLine>
                  </div>
                  <div className="flex items-stretch gap-4">
                    <div className="masthead-banner flex-1 min-w-0 px-3">
                      <FitTextLine
                        className="font-display font-extrabold uppercase leading-[0.84]"
                        maxSize={132}
                      >
                        Work
                      </FitTextLine>
                    </div>
                    <div className="flex items-center justify-end shrink-0 w-[112px] xl:w-[126px]">
                      <PostageStamp className="w-full" />
                    </div>
                  </div>
                </div>

                <div className="border-y border-[var(--rule-mid)] py-4 space-y-2">
                  <div className="flex items-baseline justify-between font-body text-xs uppercase tracking-[0.1em] opacity-75">
                    <span>Selected Archive Index</span>
                    <span>{PROJECTS.length} Editions · 2023 : {PROFILE.editionDate}</span>
                  </div>
                  <p className="font-editorial text-xl xl:text-2xl leading-[1.15]">
                    Flagship commerce, architectural monographs, and tactile WebGL publications.
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="dropcap font-body text-base xl:text-lg leading-[1.5]">
                    As an artisan, I start from raw grid structure to build iconic digital editions
                    that stand apart. Click any book spine to slide it cleanly into center focus.
                  </p>
                  <p className="text-xs font-display uppercase tracking-[0.12em] opacity-70">
                    Click any spine, scroll sideways, or use arrow keys →
                  </p>
                </div>
              </section>

              {/* Expandable Vertical Spine Columns */}
              {PROJECTS.map((project, idx) => {
                const isOpen = openSlug === project.slug;
                return (
                  <article
                    key={project.slug}
                    data-spine-slug={project.slug}
                    className="work-spine-item flex h-full border-r shrink-0 transition-[width,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden"
                    style={{
                      borderColor: "var(--rule-mid)",
                      backgroundColor: isOpen ? "var(--paper-deep)" : "var(--paper-base)",
                      width: isOpen ? "clamp(410px, 36vw, 500px)" : `${SPINE_CLOSED_W}px`,
                    }}
                  >
                    <button
                      type="button"
                      data-cursor="OPEN"
                      onClick={() => handleToggleSpine(project.slug, idx)}
                      aria-expanded={isOpen}
                      aria-label={`${isOpen ? "Collapse" : "Expand"} ${project.title}`}
                      className="brand-spine-btn w-[94px] shrink-0 h-full flex flex-col items-center justify-between py-8 hover:bg-[#beb5ab]/70 transition-colors"
                    >
                      <span className="font-display font-extrabold uppercase text-3xl lg:text-4xl writing-vertical tracking-tight">
                        {project.shortTitle}
                      </span>

                      <div className="flex flex-col items-center gap-3">
                        {project.isNew && (
                          <span className="badge-new writing-vertical py-2 px-1">New</span>
                        )}
                        <span className="font-body text-sm writing-vertical opacity-80">
                          {project.year}
                        </span>
                        <span className="font-display text-xs opacity-60">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </button>

                    {isOpen && (
                      <div
                        data-spine-panel
                        className="flex-1 min-w-0 h-full flex flex-col justify-between p-6 xl:p-7 border-l border-[var(--rule-faint)] gap-4"
                      >
                        <div className="space-y-3">
                          <div className="plate-frame border border-[#1d1d1b] aspect-[16/10] bg-[#beb5ab]">
                            <div className="plate-zoom">
                              <img
                                src={project.thumbImage}
                                alt={project.title}
                                width={640}
                                height={400}
                                className="w-full h-full object-cover"
                                style={{
                                  objectPosition: project.objectPosition ?? "center center",
                                  ...(project.imageFilter
                                    ? { ["--tone-filter" as string]: project.imageFilter }
                                    : {}),
                                }}
                              />
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                            <div className="flex flex-wrap gap-1.5">
                              {project.categories.map((cat) => (
                                <span
                                  key={cat}
                                  className="px-2 py-0.5 bg-[#1d1d1b] text-[#cdc6be] font-display uppercase text-xs tracking-wider"
                                >
                                  {cat}
                                </span>
                              ))}
                            </div>
                            <span className="font-body text-xs uppercase tracking-[0.08em] opacity-70">
                              Edition {project.year}
                            </span>
                          </div>
                          <h2 className="font-display font-extrabold uppercase text-4xl leading-[0.88]">
                            {project.title}
                          </h2>
                          <p className="font-body text-sm xl:text-base leading-[1.48] opacity-90">
                            {project.summary}
                          </p>
                        </div>

                        <div className="space-y-4">
                          <dl className="divide-y divide-[var(--rule-faint)] border-y border-[var(--rule-mid)] font-body text-xs sm:text-sm">
                            <div className="py-2 flex items-baseline justify-between gap-3">
                              <dt className="uppercase tracking-[0.08em] opacity-65 shrink-0">Client</dt>
                              <dd className="text-right font-medium truncate">{project.client}</dd>
                            </div>
                            <div className="py-2 flex items-baseline justify-between gap-3">
                              <dt className="uppercase tracking-[0.08em] opacity-65 shrink-0">Role</dt>
                              <dd className="text-right truncate">{project.role}</dd>
                            </div>
                            <div className="py-2 flex items-baseline justify-between gap-3">
                              <dt className="uppercase tracking-[0.08em] opacity-65 shrink-0">Scope</dt>
                              <dd className="text-right leading-snug">{project.deliverables.join(" · ")}</dd>
                            </div>
                          </dl>

                          <a
                            href={`/work/${project.slug}`}
                            data-cursor="VIEW"
                            onClick={(e) => {
                              e.preventDefault();
                              void navigateWithCurtain(`/work/${project.slug}`, {
                                color: "#1d1d1b",
                                image: project.heroImage,
                              });
                            }}
                            className="w-full py-3 px-5 min-h-[48px] bg-[#1d1d1b] text-[#cdc6be] font-display font-extrabold uppercase text-xl tracking-wide flex items-center justify-between hover:bg-[#c03f13] hover:text-white transition-colors"
                          >
                            <span>Open Case Study</span>
                            <span aria-hidden="true">→</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}

              {/* End Panel */}
              <section
                className="flex flex-col items-center justify-center text-center h-full px-12 shrink-0"
                style={{ width: `${END_PANEL_W}px` }}
              >
                <p className="font-editorial text-4xl leading-tight mb-6">
                  End of selected archive
                </p>
                <a
                  href="/about"
                  data-magnetic
                  data-cursor="OPEN"
                  onClick={(e) => {
                    e.preventDefault();
                    void navigateWithCurtain("/about", { color: "#1d1d1b" });
                  }}
                  className="oval-cta"
                >
                  <span className="oval-label">About</span>
                  <span className="oval-arrow" aria-hidden="true">→</span>
                </a>
              </section>
            </div>
          </main>
        </>
      ) : (
        /* Tablet 2-Column Grid & Mobile Vertical Thumbnail List */
        <main id="main-content" className="w-full safe-px">
          <section className="py-6 border-b border-[var(--rule-mid)] space-y-2.5">
            <div className="masthead-banner w-full px-3">
              <FitTextLine
                as="h1"
                className="font-display font-extrabold uppercase leading-[0.86]"
                maxSize={170}
              >
                Featured
              </FitTextLine>
            </div>
            <div className="flex items-stretch gap-3">
              <div className="masthead-banner flex-1 min-w-0 px-3">
                <FitTextLine
                  className="font-display font-extrabold uppercase leading-[0.86]"
                  maxSize={165}
                >
                  Work
                </FitTextLine>
              </div>
              <div className="flex items-center justify-end shrink-0 w-[clamp(86px,22vw,164px)]">
                <PostageStamp className="w-full" />
              </div>
            </div>
          </section>

          {/* Tablet (md): 2-column broadsheet plate grid */}
          <section aria-label="Project archive grid" className="hidden md:grid grid-cols-2 gap-6 py-8">
            {PROJECTS.map((project) => (
              <a
                key={project.slug}
                href={`/work/${project.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  void navigateWithCurtain(`/work/${project.slug}`, {
                    color: "#1d1d1b",
                    image: project.heroImage,
                  });
                }}
                className="group block border border-[#1d1d1b] bg-[var(--paper-tint)] overflow-hidden"
              >
                <div className="plate-frame aspect-[16/10] border-b border-[#1d1d1b] bg-[#beb5ab]">
                  <div className="plate-zoom">
                    <img
                      src={project.thumbImage}
                      alt={project.title}
                      width={640}
                      height={400}
                      className="w-full h-full object-cover"
                      style={{
                        objectPosition: project.objectPosition ?? "center center",
                        ...(project.imageFilter ? { ["--tone-filter" as string]: project.imageFilter } : {}),
                      }}
                    />
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h2 className="font-display font-extrabold uppercase text-2xl leading-[0.9] group-hover:text-[#c03f13] transition-colors">
                      {project.title}
                    </h2>
                    {project.isNew && <span className="badge-new">New</span>}
                  </div>
                  <p className="font-body text-xs uppercase tracking-wider opacity-70 mb-2">
                    {project.categories.join(" • ")} • {project.year}
                  </p>
                  <p className="font-body text-sm opacity-85 line-clamp-2">{project.summary}</p>
                </div>
              </a>
            ))}
          </section>

          {/* Phone (<md): Classic vertical thumbnail list */}
          <section aria-label="Project list" className="md:hidden divide-y divide-[var(--rule-mid)]">
            {PROJECTS.map((project) => (
              <a
                key={project.slug}
                href={`/work/${project.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  void navigateWithCurtain(`/work/${project.slug}`, {
                    color: "#1d1d1b",
                    image: project.heroImage,
                  });
                }}
                className="flex items-center gap-3.5 py-4 min-h-[84px] group"
              >
                <div className="w-24 sm:w-32 aspect-[16/10] shrink-0 border border-[#1d1d1b] overflow-hidden bg-[#beb5ab]">
                  <img
                    src={project.thumbImage}
                    alt={project.title}
                    width={160}
                    height={100}
                    className="w-full h-full object-cover"
                    style={{
                      objectPosition: project.objectPosition ?? "center center",
                      ...(project.imageFilter ? { ["--tone-filter" as string]: project.imageFilter } : {}),
                    }}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display font-extrabold uppercase text-2xl leading-[0.9] group-hover:text-[#c03f13] transition-colors truncate">
                    {project.title}
                  </h2>
                  <div className="flex items-center gap-2 mt-1.5">
                    {project.isNew && <span className="badge-new">New</span>}
                    <span className="font-body text-sm opacity-80">{project.year}</span>
                  </div>
                </div>
                <span aria-hidden="true" className="font-display text-xl opacity-60 shrink-0">
                  →
                </span>
              </a>
            ))}
          </section>

          <div className="-mx-[max(var(--page-px),env(safe-area-inset-left))]">
            <MarqueeCTA />
            <Footer />
          </div>
        </main>
      )}
    </div>
  );
}
