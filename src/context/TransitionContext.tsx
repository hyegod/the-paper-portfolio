import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";
import { PaperCurtainController } from "../lib/paperCurtain";
import { preloadSiteAssets } from "../lib/preloader";
import { PROFILE } from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface NavigateOptions {
  color?: string;
  image?: string | null;
  horizontal?: boolean;
}

interface TransitionContextValue {
  bootReady: boolean;
  menuOpen: boolean;
  menuNavigating: boolean;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  contactOpen: boolean;
  contactSubject: string;
  openContact: (subject?: string) => void;
  closeContact: () => void;
  bwMode: boolean;
  toggleBwMode: () => void;
  gridVisible: boolean;
  toggleGrid: () => void;
  overlayLocked: boolean;
  setOverlayLocked: (locked: boolean) => void;
  isTransitioning: boolean;
  navigateWithCurtain: (to: string, opts?: NavigateOptions) => Promise<void>;
  registerLenis: (instance: Lenis | null) => void;
  restoreLastFocus: () => void;
  instantMenuClose: boolean;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const curtainHostRef = useRef<HTMLDivElement | null>(null);
  const fallbackWipeRef = useRef<HTMLDivElement | null>(null);
  const preloaderRef = useRef<HTMLDivElement | null>(null);
  const preloaderMarkRef = useRef<HTMLSpanElement | null>(null);
  const controllerRef = useRef<PaperCurtainController | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const busyRef = useRef(false);

  const [bootReady, setBootReady] = useState(false);
  const [menuOpen, setMenuOpenState] = useState(false);
  const [menuNavigating, setMenuNavigating] = useState(false);
  const [instantMenuClose, setInstantMenuClose] = useState(false);
  const menuOpenRef = useRef(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState("Project Request");
  const [bwMode, setBwMode] = useState(false);
  const [gridVisible, setGridVisible] = useState(false);
  const [overlayLocked, setOverlayLocked] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const rememberTrigger = useCallback(() => {
    const active = document.activeElement;
    if (active instanceof HTMLElement && active !== document.body) {
      lastTriggerRef.current = active;
    }
  }, []);

  const restoreLastFocus = useCallback(() => {
    const el = lastTriggerRef.current;
    lastTriggerRef.current = null;
    if (el && el.isConnected) {
      requestAnimationFrame(() => el.focus());
    }
  }, []);

  const setMenuOpen = useCallback(
    (open: boolean) => {
      if (open) {
        rememberTrigger();
        setInstantMenuClose(false);
        setMenuNavigating(false);
      }
      menuOpenRef.current = open;
      setMenuOpenState(open);
    },
    [rememberTrigger],
  );

  // Initialize single on-demand WebGL curtain controller (StrictMode-safe) + silent refresh preloader
  useEffect(() => {
    const host = curtainHostRef.current;
    if (!host) return;

    const controller = new PaperCurtainController(host, {
      color: "#1d1d1b",
      background: "#1d1d1b",
      backgroundOpacity: 0,
      duration: 0.92,
      ease: "power3.inOut",
      amplitude: 0.16,
      rippedFrequency: 3.4,
      rippedAmplitude: 0.042,
      curveFrequency: 1.0,
      curveAmplitude: 0.075,
      rippedDelta: 1.05,
      rippedHeight: 0.065,
    });
    controllerRef.current = controller;

    let cancelled = false;

    // Hand off seamlessly from static index.html #boot-veil once React's preloaderRef is mounted
    const handoffFrame = requestAnimationFrame(() => {
      document.getElementById("boot-veil")?.remove();
    });

    const hideVeil = () => {
      document.getElementById("boot-veil")?.remove();
      const veil = preloaderRef.current;
      if (!veil) return;
      veil.style.opacity = "0";
      veil.style.visibility = "hidden";
      veil.style.pointerEvents = "none";
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const markEl = preloaderMarkRef.current;
    if (markEl && !reducedMotion) {
      gsap.fromTo(
        markEl,
        { opacity: 0, y: 8 },
        { opacity: 0.82, y: 0, duration: 0.48, delay: 0.14, ease: "power2.out" },
      );
    }

    const runBootPreload = async () => {
      await preloadSiteAssets({ minDurationMs: 950, timeoutMs: 4500 });
      if (cancelled) return;

      const veil = preloaderRef.current;
      const mark = preloaderMarkRef.current;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isHomeDesktop = window.location.pathname === "/" && window.innerWidth >= 768;

      if (!veil || reduced) {
        ScrollTrigger.refresh();
        setBootReady(true);
        hideVeil();
        return;
      }

      // Stage 1 Exit: Fade out "The Farrelio Paper" mark COMPLETELY first, plus a calm dark ink beat
      if (mark) {
        await new Promise<void>((resolve) => {
          gsap.to(mark, {
            opacity: 0,
            y: -12,
            duration: 0.56,
            ease: "power2.inOut",
            overwrite: "auto",
            onComplete: () => resolve(),
            onInterrupt: () => resolve(),
          });
        });
        if (cancelled) return;
        await new Promise<void>((resolve) => window.setTimeout(resolve, 180));
        if (cancelled) return;
      }

      ScrollTrigger.refresh();
      veil.style.pointerEvents = "none";

      // Stage 2 Entrance: Only after Stage 1 text is 100% gone, bring in the page cleanly
      if (isHomeDesktop) {
        // Seamless color-matched handoff to HomePage's #1d1d1b press table; broadsheet enters from off-screen
        setBootReady(true);
        requestAnimationFrame(() => {
          if (!cancelled) hideVeil();
        });
      } else if (controller.isAvailable()) {
        // Subpages & mobile tear open slowly with WebGL newsprint fibers after text has cleared
        controller.setColor("#1d1d1b");
        controller.setHorizontal(false);
        controller.setFlip(true);
        await controller.setImage(null);
        if (cancelled) return;
        controller.setProgressImmediate(1);
        setBootReady(true);
        hideVeil();
        await controller.animateTo(0, 1.25, "power3.inOut");
      } else {
        setBootReady(true);
        gsap.to(veil, {
          yPercent: -100,
          duration: 1.05,
          ease: "power3.inOut",
          onComplete: hideVeil,
        });
      }
    };

    void runBootPreload();

    // Guaranteed safety fallback so the veil can never remain visible
    const bootGuard = window.setTimeout(() => {
      if (!cancelled) {
        setBootReady(true);
        hideVeil();
      }
    }, 6400);

    return () => {
      cancelled = true;
      cancelAnimationFrame(handoffFrame);
      window.clearTimeout(bootGuard);
      if (markEl) gsap.killTweensOf(markEl);
      controller.dispose();
      controllerRef.current = null;
    };
  }, []);

  // Sync monochrome ink mode on <html>
  useEffect(() => {
    document.documentElement.classList.toggle("bw-ink-mode", bwMode);
  }, [bwMode]);

  // Global keyboard shortcuts: Escape closes modals/menu; G toggles broadsheet column grid
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if (e.key === "Escape") {
        if (contactOpen) {
          setContactOpen(false);
          restoreLastFocus();
        } else if (menuOpen && !busyRef.current) {
          setInstantMenuClose(false);
          setMenuNavigating(false);
          menuOpenRef.current = false;
          setMenuOpenState(false);
          restoreLastFocus();
        }
      } else if (!typing && (e.key === "g" || e.key === "G") && !e.metaKey && !e.ctrlKey && !e.altKey) {
        setGridVisible((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [contactOpen, menuOpen, restoreLastFocus]);

  // Lock body scroll and pause Lenis when menu, contact modal, gallery drawer, or curtain is active
  useEffect(() => {
    const anyOverlay = menuOpen || contactOpen || overlayLocked;
    const locked = anyOverlay || isTransitioning;
    document.body.style.overflow = anyOverlay ? "hidden" : "";
    if (locked) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, contactOpen, overlayLocked, isTransitioning]);

  const registerLenis = useCallback((instance: Lenis | null) => {
    lenisRef.current = instance;
  }, []);

  const toggleMenu = useCallback(() => {
    if (busyRef.current) return;
    setMenuOpenState((prev) => {
      const next = !prev;
      menuOpenRef.current = next;
      if (next) {
        rememberTrigger();
        setInstantMenuClose(false);
        setMenuNavigating(false);
      } else {
        setInstantMenuClose(false);
        restoreLastFocus();
      }
      return next;
    });
  }, [rememberTrigger, restoreLastFocus]);

  const openContact = useCallback(
    (subject = "Project Request") => {
      rememberTrigger();
      setContactSubject(subject);
      setInstantMenuClose(true);
      setMenuNavigating(false);
      menuOpenRef.current = false;
      setMenuOpenState(false);
      setContactOpen(true);
    },
    [rememberTrigger],
  );

  const closeContact = useCallback(() => {
    setContactOpen(false);
    restoreLastFocus();
  }, [restoreLastFocus]);

  const toggleBwMode = useCallback(() => setBwMode((v) => !v), []);
  const toggleGrid = useCallback(() => setGridVisible((v) => !v), []);

  const runFallbackWipe = useCallback(
    (color: string, horizontal: boolean, onMidpoint: () => void, skipCover = false): Promise<void> => {
      const wipe = fallbackWipeRef.current;
      if (!wipe) {
        onMidpoint();
        return Promise.resolve();
      }
      wipe.style.backgroundColor = color;
      wipe.style.visibility = "visible";

      return new Promise((resolve) => {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          window.clearTimeout(timer);
          wipe.style.visibility = "hidden";
          resolve();
        };
        const timer = window.setTimeout(finish, 3200);

        const tl = gsap.timeline({ onComplete: finish, onInterrupt: finish });
        if (horizontal) {
          if (skipCover) {
            tl.set(wipe, { xPercent: 0, yPercent: 0 })
              .call(onMidpoint)
              .to(wipe, { xPercent: -100, duration: 0.96, ease: "power3.inOut" }, "+=0.18");
          } else {
            tl.fromTo(wipe, { xPercent: 100, yPercent: 0 }, { xPercent: 0, duration: 0.78, ease: "power3.inOut" })
              .call(onMidpoint)
              .to(wipe, { xPercent: -100, duration: 0.96, ease: "power3.inOut" }, "+=0.18");
          }
        } else if (skipCover) {
          tl.set(wipe, { xPercent: 0, yPercent: 0 })
            .call(onMidpoint)
            .to(wipe, { yPercent: -100, duration: 0.96, ease: "power3.inOut" }, "+=0.18");
        } else {
          tl.fromTo(wipe, { yPercent: 100, xPercent: 0 }, { yPercent: 0, duration: 0.78, ease: "power3.inOut" })
            .call(onMidpoint)
            .to(wipe, { yPercent: -100, duration: 0.96, ease: "power3.inOut" }, "+=0.18");
        }
      });
    },
    [],
  );

  const navigateWithCurtain = useCallback(
    async (to: string, opts: NavigateOptions = {}) => {
      if (busyRef.current) return;
      if (to === location.pathname) {
        setInstantMenuClose(false);
        setMenuNavigating(false);
        menuOpenRef.current = false;
        setMenuOpenState(false);
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0);
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }

      const performSwap = () => {
        setInstantMenuClose(true);
        setMenuNavigating(false);
        menuOpenRef.current = false;
        setMenuOpenState(false);
        navigate(to);
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: true });
        }
        window.scrollTo(0, 0);
      };

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const controller = controllerRef.current;

      if (reduced) {
        performSwap();
        return;
      }

      const cameFromMenu = menuOpenRef.current;
      busyRef.current = true;
      setIsTransitioning(true);

      // Always use rich press-ink #1d1d1b so torn newsprint fibers contrast crisply over beige paper
      const color = opts.color && opts.color !== "#cdc6be" ? opts.color : "#1d1d1b";
      const horizontal = opts.horizontal ?? to === "/work";

      try {
        // When leaving the dark MenuOverlay, smoothly fade out menu typography first so the dark ink handoff is seamless
        if (cameFromMenu) {
          setMenuNavigating(true);
          await new Promise<void>((r) => window.setTimeout(r, 380));
        }

        if (controller && controller.isAvailable()) {
          controller.setColor(color);
          controller.setHorizontal(horizontal);
          controller.setFlip(false);
          await controller.setImage(opts.image ?? null);

          if (cameFromMenu) {
            // Seamless solid #1d1d1b handoff from dark menu into WebGL torn-paper reveal
            controller.setProgressImmediate(1);
          } else {
            // Unhurried, weighted cover sweep across the current sheet
            await controller.animateTo(1, 0.86, "power3.inOut");
          }

          performSwap();

          // Calm editorial settle beat so FitTextLine, hero images, and ScrollTrigger commit before reveal
          await new Promise<void>((r) =>
            requestAnimationFrame(() => requestAnimationFrame(() => window.setTimeout(r, 180))),
          );

          controller.setFlip(true);
          await controller.animateTo(0, 1.12, "power3.inOut");
        } else {
          await runFallbackWipe(color, horizontal, performSwap, cameFromMenu);
        }
      } catch {
        performSwap();
      } finally {
        busyRef.current = false;
        setMenuNavigating(false);
        setIsTransitioning(false);
        requestAnimationFrame(() => ScrollTrigger.refresh());
      }
    },
    [location.pathname, navigate, runFallbackWipe],
  );

  return (
    <TransitionContext.Provider
      value={{
        bootReady,
        menuOpen,
        menuNavigating,
        setMenuOpen,
        toggleMenu,
        contactOpen,
        contactSubject,
        openContact,
        closeContact,
        bwMode,
        toggleBwMode,
        gridVisible,
        toggleGrid,
        overlayLocked,
        setOverlayLocked,
        isTransitioning,
        navigateWithCurtain,
        registerLenis,
        restoreLastFocus,
        instantMenuClose,
      }}
    >
      {children}

      {/* Silent refresh preloader veil: no spinner/bar, holds ink cover until fonts & images are decoded */}
      <div
        ref={preloaderRef}
        data-preloader-veil="true"
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100dvh",
          backgroundColor: "var(--ink-primary, #1d1d1b)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: "var(--z-preloader, 120)" as unknown as number,
          pointerEvents: "auto",
        }}
      >
        <span
          ref={preloaderMarkRef}
          data-preloader-mark="true"
          className="font-masthead text-[clamp(1.35rem,3.4vw,2.2rem)] tracking-wide text-[#cdc6be] select-none px-4 text-center"
          style={{ opacity: 0 }}
        >
          {PROFILE.paperTitle}
        </span>
      </div>

      {/* Full-viewport host for StrictMode-safe WebGL torn-paper curtain */}
      <div
        ref={curtainHostRef}
        data-curtain-host="true"
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100dvh",
          zIndex: "var(--z-curtain)" as unknown as number,
          pointerEvents: "none",
          visibility: "hidden",
          overflow: "hidden",
        }}
      />

      {/* Lightweight CSS fallback wipe when WebGL is unavailable */}
      <div
        ref={fallbackWipeRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100dvh",
          zIndex: "var(--z-curtain)" as unknown as number,
          pointerEvents: "none",
          visibility: "hidden",
          willChange: "transform",
        }}
      />
    </TransitionContext.Provider>
  );
}

export function useTransition() {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error("useTransition must be used inside TransitionProvider");
  return ctx;
}
