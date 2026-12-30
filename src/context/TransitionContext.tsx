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
  const controllerRef = useRef<PaperCurtainController | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const busyRef = useRef(false);

  const [bootReady, setBootReady] = useState(false);
  const [menuOpen, setMenuOpenState] = useState(false);
  const [instantMenuClose, setInstantMenuClose] = useState(false);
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
      }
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
      duration: 0.72,
      ease: "power3.inOut",
      amplitude: 0.22,
      rippedFrequency: 3.8,
      rippedAmplitude: 0.055,
      curveFrequency: 1.1,
      curveAmplitude: 0.1,
      rippedDelta: 1.1,
      rippedHeight: 0.08,
    });
    controllerRef.current = controller;

    let cancelled = false;
    const hideVeil = () => {
      const veil = preloaderRef.current;
      if (!veil) return;
      veil.style.opacity = "0";
      veil.style.visibility = "hidden";
      veil.style.pointerEvents = "none";
    };

    const runBootPreload = async () => {
      await preloadSiteAssets(1600);
      if (cancelled) return;

      ScrollTrigger.refresh();
      setBootReady(true);

      const veil = preloaderRef.current;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isHomeDesktop = window.location.pathname === "/" && window.innerWidth >= 768;

      if (!veil || reduced) {
        hideVeil();
        return;
      }

      veil.style.pointerEvents = "none";

      if (isHomeDesktop) {
        // Softly drop the ink veil so HomePage's broadsheet press-table arrival shines cleanly
        gsap.to(veil, {
          opacity: 0,
          duration: 0.28,
          ease: "power2.out",
          onComplete: hideVeil,
        });
      } else if (controller.isAvailable()) {
        // Subpages & mobile tear open with WebGL newsprint fibers after everything is preloaded
        controller.setColor("#1d1d1b");
        controller.setHorizontal(false);
        controller.setFlip(true);
        await controller.setImage(null);
        if (cancelled) return;
        controller.setProgressImmediate(1);
        hideVeil();
        await controller.animateTo(0, 0.78, "expo.out");
      } else {
        gsap.to(veil, {
          yPercent: -100,
          duration: 0.58,
          ease: "expo.inOut",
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
    }, 3200);

    return () => {
      cancelled = true;
      window.clearTimeout(bootGuard);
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
        } else if (menuOpen) {
          setInstantMenuClose(false);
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
    setMenuOpenState((prev) => {
      const next = !prev;
      if (next) {
        rememberTrigger();
        setInstantMenuClose(false);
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
    (color: string, horizontal: boolean, onMidpoint: () => void): Promise<void> => {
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
        const timer = window.setTimeout(finish, 1400);

        const tl = gsap.timeline({ onComplete: finish, onInterrupt: finish });
        if (horizontal) {
          tl.fromTo(wipe, { xPercent: 100, yPercent: 0 }, { xPercent: 0, duration: 0.42, ease: "power3.inOut" })
            .call(onMidpoint)
            .to(wipe, { xPercent: -100, duration: 0.48, ease: "expo.out" }, "+=0.04");
        } else {
          tl.fromTo(wipe, { yPercent: 100, xPercent: 0 }, { yPercent: 0, duration: 0.42, ease: "power3.inOut" })
            .call(onMidpoint)
            .to(wipe, { yPercent: -100, duration: 0.48, ease: "expo.out" }, "+=0.04");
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

      busyRef.current = true;
      setIsTransitioning(true);
      const color = opts.color ?? "#1d1d1b";
      const horizontal = opts.horizontal ?? false;

      try {
        if (controller && controller.isAvailable()) {
          controller.setColor(color);
          controller.setHorizontal(horizontal);
          controller.setFlip(false);
          await controller.setImage(opts.image ?? null);
          await controller.animateTo(1, 0.54, "power3.inOut");
          performSwap();
          await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
          controller.setFlip(true);
          await controller.animateTo(0, 0.62, "expo.out");
        } else {
          await runFallbackWipe(color, horizontal, performSwap);
        }
      } catch {
        performSwap();
      } finally {
        busyRef.current = false;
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
          backgroundColor: "var(--ink-primary)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: "var(--z-preloader)" as unknown as number,
          pointerEvents: "auto",
        }}
      >
        <span className="preloader-mark font-masthead text-[clamp(1.35rem,3.4vw,2.2rem)] tracking-wide text-[#cdc6be] select-none px-4 text-center">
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
