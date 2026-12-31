import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import gsap from "gsap";
import { useTransition } from "../context/TransitionContext";
import { PROFILE } from "../data/portfolio";

const MENU_ITEMS = [
  { label: "Index", to: "/", caption: "Front Page Broadsheet" },
  { label: "Work", to: "/work", caption: "Featured Specimen Archive" },
  { label: "About", to: "/about", caption: "Profile, Honors & Talks" },
  { label: "Legal", to: "/legal", caption: "Privacy Notice & Colophon" },
];

export function MenuOverlay() {
  const {
    menuOpen,
    menuNavigating,
    setMenuOpen,
    navigateWithCurtain,
    openContact,
    restoreLastFocus,
    instantMenuClose,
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
    const words = root.querySelectorAll<HTMLElement>("[data-menu-word]");
    const extras = root.querySelectorAll<HTMLElement>("[data-menu-extra]");
    tlRef.current = gsap
      .timeline({
        onComplete: () => {
          tlRef.current = null;
          setRendered(false);
        },
      })
      .to(words, {
        yPercent: -108,
        duration: 0.34,
        stagger: 0.028,
        ease: "power3.in",
      })
      .to(extras, { opacity: 0, y: 10, duration: 0.22, ease: "power2.in" }, "<")
      .to(
        root,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.46,
          ease: "power3.inOut",
        },
        "-=0.1",
      );
  }, [menuOpen, instantMenuClose, rendered]);

  // Smoothly drift menu typography out before WebGL torn-paper reveal takes over on navigation
  useEffect(() => {
    if (!menuNavigating || !rendered) return;
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    tlRef.current?.kill();
    const words = root.querySelectorAll<HTMLElement>("[data-menu-word]");
    const strike = root.querySelectorAll<HTMLElement>("[data-menu-strike]");
    const extras = root.querySelectorAll<HTMLElement>("[data-menu-extra]");

    tlRef.current = gsap
      .timeline()
      .to(strike, { scaleX: 0, transformOrigin: "right center", duration: 0.24, ease: "power2.in" })
      .to(
        words,
        {
          opacity: 0,
          y: -16,
          duration: 0.34,
          stagger: 0.024,
          ease: "power2.inOut",
        },
        "<",
      )
      .to(extras, { opacity: 0, y: 8, duration: 0.26, ease: "power2.inOut" }, "<");
  }, [menuNavigating, rendered]);

  useEffect(() => {
    if (!rendered || !menuOpen) return;
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const focusTimer = window.setTimeout(() => {
      rootRef.current?.focus({ preventScroll: true });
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
            duration: 0.62,
            ease: "expo.inOut",
          },
        )
        .fromTo(
          words,
          { yPercent: 112, opacity: 1, y: 0 },
          {
            yPercent: 0,
            duration: 0.76,
            stagger: 0.06,
            ease: "expo.out",
          },
          "-=0.22",
        )
        .fromTo(
          strike,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.44, ease: "expo.out" },
          "-=0.34",
        )
        .fromTo(
          extras,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.38, stagger: 0.05, ease: "expo.out" },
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

  const activeCaption =
    MENU_ITEMS.find((i) => i.to === hoveredTo)?.caption ??
    MENU_ITEMS.find((i) => isCurrent(i.to))?.caption ??
    PROFILE.paperTitle;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      tabIndex={-1}
      data-cursor-theme="dark"
      className="fixed inset-0 flex flex-col justify-between overflow-y-auto safe-px safe-pb outline-none"
      style={{
        minHeight: "100dvh",
        maxHeight: "100dvh",
        backgroundColor: "var(--ink-primary)",
        color: "var(--paper-base)",
        zIndex: "var(--z-menu)",
        paddingTop: "calc(var(--nav-h) + 1.5vh)",
      }}
    >
      <nav
        aria-label="Primary overlay navigation"
        className="flex-1 flex flex-col items-center justify-center py-6"
        onMouseLeave={() => setHoveredTo(null)}
      >
        {MENU_ITEMS.map((item, idx) => {
          const active = isCurrent(item.to);
          const dimmed = hoveredTo !== null && hoveredTo !== item.to;
          return (
            <div key={item.to} className="overflow-hidden -my-1 sm:-my-1.5 py-1.5 px-2">
              <a
                ref={idx === 0 ? firstBtnRef : undefined}
                href={item.to}
                data-menu-word
                data-cursor="OPEN"
                onMouseEnter={() => setHoveredTo(item.to)}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) setHoveredTo(item.to);
                }}
                onBlur={() => setHoveredTo(null)}
                onClick={(e) => {
                  e.preventDefault();
                  void navigateWithCurtain(item.to, {
                    color: "#1d1d1b",
                    horizontal: item.to === "/work",
                  });
                }}
                className="group relative inline-flex items-center justify-center px-4 pt-[0.08em] pb-[0.04em] font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.94] transition-[letter-spacing,opacity] duration-300 hover:tracking-[0.015em]"
                style={{
                  fontSize: "clamp(3rem, min(14.5dvh, 19vw), 10.4rem)",
                  color: "var(--paper-base)",
                  opacity: dimmed ? 0.32 : 1,
                }}
              >
                <span className="relative z-10">{item.label}</span>
                {active && (
                  <span
                    data-menu-strike
                    aria-hidden="true"
                    className="absolute left-0 right-0 z-20 pointer-events-none"
                    style={{
                      top: "54%",
                      height: "clamp(5px, 0.85dvh, 9px)",
                      transform: "translateY(-50%)",
                      backgroundColor: "var(--accent-vermilion)",
                    }}
                  />
                )}
              </a>
            </div>
          );
        })}

        <p
          data-menu-extra
          className="mt-5 font-editorial italic text-lg sm:text-xl opacity-70 tracking-wide text-center"
        >
          {activeCaption}
        </p>
      </nav>

      {/* Minimalist centered bottom row (faithful to reference) */}
      <div
        data-menu-extra
        className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-1 pt-3 pb-2"
      >
        {PROFILE.socials.map((soc) => (
          <span key={soc.label} className="inline-flex items-center gap-3 sm:gap-4">
            <a
              href={soc.href}
              target="_blank"
              rel="noreferrer"
              className="font-display font-extrabold text-sm sm:text-base md:text-lg tracking-wider uppercase hover:text-white transition-colors min-h-[44px] inline-flex items-center"
            >
              {soc.label}
            </a>
            <span aria-hidden="true" className="opacity-45">
              •
            </span>
          </span>
        ))}
        <button
          type="button"
          data-cursor="WRITE"
          onClick={() => openContact("Project Request")}
          className="font-display font-extrabold text-sm sm:text-base md:text-lg tracking-wider uppercase text-[#cdc6be] hover:text-[#c03f13] underline underline-offset-4 transition-colors min-h-[44px] inline-flex items-center"
        >
          Email Dispatch
        </button>
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            restoreLastFocus();
          }}
          className="sr-only"
        >
          Close menu
        </button>
      </div>
    </div>
  );
}
