import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import gsap from "gsap";
import { useTransition } from "../context/TransitionContext";
import { PROFILE } from "../data/portfolio";

const MENU_ITEMS = [
  { num: "01", label: "Index", to: "/" },
  { num: "02", label: "Archive", to: "/work" },
  { num: "03", label: "Studio", to: "/about" },
  { num: "04", label: "Legal", to: "/legal" },
];

export function MenuOverlay() {
  const {
    menuOpen,
    setMenuOpen,
    navigateWithCurtain,
    openContact,
    restoreLastFocus,
    instantMenuClose,
    bwMode,
    toggleBwMode,
    gridVisible,
    toggleGrid,
  } = useTransition();
  const location = useLocation();
  const [rendered, setRendered] = useState(menuOpen);
  const [hoveredTo, setHoveredTo] = useState<string | null>(null);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const firstBtnRef = useRef<HTMLAnchorElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (menuOpen) {
      setRendered(true);
      setHoveredTo(null);
      return;
    }

    if (!rendered) return;

    if (instantMenuClose || reduced) {
      tlRef.current?.kill();
      tlRef.current = null;
      setRendered(false);
      return;
    }

    const root = rootRef.current;
    if (!root) {
      setRendered(false);
      return;
    }

    tlRef.current?.kill();
    const lines = root.querySelectorAll<HTMLElement>("[data-menu-word]");
    const extras = root.querySelectorAll<HTMLElement>("[data-menu-extra]");
    tlRef.current = gsap
      .timeline({
        onComplete: () => {
          tlRef.current = null;
          setRendered(false);
        },
      })
      .to(lines, {
        yPercent: -108,
        duration: 0.24,
        stagger: 0.025,
        ease: "power3.in",
      })
      .to(extras, { opacity: 0, y: 10, duration: 0.16, ease: "power2.in" }, "<")
      .to(
        root,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.32,
          ease: "power3.in",
        },
        "-=0.1",
      );
  }, [menuOpen, instantMenuClose, rendered]);

  useEffect(() => {
    if (!rendered || !menuOpen) return;
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const focusTimer = window.setTimeout(() => {
      firstBtnRef.current?.focus();
    }, 60);

    if (!reduced) {
      tlRef.current?.kill();
      const words = root.querySelectorAll<HTMLElement>("[data-menu-word]");
      const strike = root.querySelectorAll<HTMLElement>("[data-menu-strike]");
      const extras = root.querySelectorAll<HTMLElement>("[data-menu-extra]");

      tlRef.current = gsap
        .timeline({
          onComplete: () => {
            tlRef.current = null;
          },
        })
        .fromTo(
          root,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.48,
            ease: "expo.inOut",
          },
        )
        .fromTo(
          words,
          { yPercent: 112 },
          {
            yPercent: 0,
            duration: 0.64,
            stagger: 0.055,
            ease: "expo.out",
          },
          "-=0.18",
        )
        .fromTo(
          strike,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.42, ease: "expo.out" },
          "-=0.32",
        )
        .fromTo(
          extras,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.36, stagger: 0.05, ease: "expo.out" },
          "-=0.36",
        );
    }

    return () => {
      window.clearTimeout(focusTimer);
    };
  }, [rendered, menuOpen]);

  useEffect(() => {
    if (!rendered || !menuOpen) return;
    const root = rootRef.current;
    if (!root) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);

      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [rendered, menuOpen]);

  if (!rendered) return null;

  const isCurrent = (to: string) => {
    if (to === "/") return location.pathname === "/";
    return location.pathname.startsWith(to);
  };

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      data-cursor-theme="dark"
      className="fixed inset-0 flex flex-col justify-between overflow-y-auto safe-px safe-pb"
      style={{
        minHeight: "100dvh",
        maxHeight: "100dvh",
        backgroundColor: "var(--ink-primary)",
        color: "var(--paper-base)",
        zIndex: "var(--z-menu)",
        paddingTop: "calc(var(--nav-h) + 1rem)",
      }}
    >
      <nav
        aria-label="Primary overlay navigation"
        className="flex-1 flex flex-col items-stretch justify-center max-w-4xl w-full mx-auto py-4"
        onMouseLeave={() => setHoveredTo(null)}
      >
        <div className="divide-y divide-[rgba(205,198,190,0.16)] border-y border-[rgba(205,198,190,0.16)]">
          {MENU_ITEMS.map((item, idx) => {
            const active = isCurrent(item.to);
            const dimmed = hoveredTo !== null && hoveredTo !== item.to;
            return (
              <div key={item.to} className="overflow-hidden">
                <a
                  ref={idx === 0 ? firstBtnRef : undefined}
                  href={item.to}
                  data-menu-word
                  data-cursor="OPEN"
                  onMouseEnter={() => setHoveredTo(item.to)}
                  onFocus={() => setHoveredTo(item.to)}
                  onBlur={() => setHoveredTo(null)}
                  onClick={(e) => {
                    e.preventDefault();
                    void navigateWithCurtain(item.to, {
                      color: "#cdc6be",
                      horizontal: item.to === "/work",
                    });
                  }}
                  className="group relative flex items-center justify-between gap-4 py-2 sm:py-3 transition-opacity duration-300 min-h-[56px]"
                  style={{
                    color: "var(--paper-base)",
                    opacity: dimmed ? 0.36 : 1,
                  }}
                >
                  <div className="flex items-baseline gap-3 sm:gap-5 min-w-0">
                    <span className="font-body text-xs sm:text-sm opacity-60 shrink-0">
                      {item.num}
                    </span>
                    <span
                      className="relative font-display font-extrabold uppercase tracking-[-0.025em] leading-[0.9] transition-[letter-spacing] duration-300 group-hover:tracking-[0.015em]"
                      style={{
                        fontSize: "clamp(2.35rem, min(11dvh, 14vw), 7.8rem)",
                      }}
                    >
                      {item.label}
                      {active && (
                        <span
                          data-menu-strike
                          aria-hidden="true"
                          className="absolute left-0 right-0 pointer-events-none"
                          style={{
                            top: "52%",
                            height: "clamp(3px, 0.55dvh, 6px)",
                            transform: "translateY(-50%)",
                            backgroundColor: "var(--accent-vermilion)",
                          }}
                        />
                      )}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-display text-2xl sm:text-4xl transition-transform duration-300 group-hover:translate-x-1 shrink-0"
                    style={{ color: active ? "var(--accent-vermilion)" : "inherit" }}
                  >
                    →
                  </span>
                </a>
              </div>
            );
          })}
        </div>

        <div data-menu-extra className="flex flex-wrap items-center justify-between gap-3 mt-5">
          <button
            type="button"
            data-cursor="WRITE"
            onClick={() => openContact("Project Request")}
            className="flex-1 sm:flex-none px-5 py-3 min-h-[44px] border text-sm font-display font-extrabold uppercase tracking-widest transition-colors duration-200 hover:bg-[#cdc6be] hover:text-[#1d1d1b]"
            style={{
              borderColor: "rgba(205,198,190,0.5)",
              color: "var(--paper-base)",
            }}
          >
            Send Project Dispatch
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleBwMode}
              aria-pressed={bwMode}
              className="px-3 py-2 min-h-[44px] border text-xs font-display uppercase tracking-wider hover:bg-[#cdc6be] hover:text-[#1d1d1b] transition-colors"
              style={{ borderColor: "rgba(205,198,190,0.35)" }}
            >
              {bwMode ? "Color Ink" : "B&W Ink"}
            </button>
            <button
              type="button"
              onClick={toggleGrid}
              aria-pressed={gridVisible}
              className="px-3 py-2 min-h-[44px] border text-xs font-display uppercase tracking-wider hover:bg-[#cdc6be] hover:text-[#1d1d1b] transition-colors"
              style={{ borderColor: "rgba(205,198,190,0.35)" }}
            >
              {gridVisible ? "Hide Grid" : "Grid"}
            </button>
          </div>
        </div>
      </nav>

      <div
        data-menu-extra
        className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-3 border-t border-[rgba(205,198,190,0.18)] max-w-4xl w-full mx-auto"
      >
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          {PROFILE.socials.map((soc, i) => (
            <span key={soc.label} className="inline-flex items-center gap-3">
              <a
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                className="font-display text-sm sm:text-base tracking-wider uppercase hover:text-white transition-colors min-h-[44px] inline-flex items-center"
              >
                {soc.label}
              </a>
              {i < PROFILE.socials.length - 1 && (
                <span aria-hidden="true" className="opacity-45">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            restoreLastFocus();
          }}
          className="text-xs font-body opacity-75 hover:opacity-100 underline underline-offset-4 min-h-[44px] px-2"
        >
          Press Esc to close
        </button>
      </div>
    </div>
  );
}
