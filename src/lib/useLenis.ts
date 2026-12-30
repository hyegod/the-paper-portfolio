import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTransition } from "../context/TransitionContext";

gsap.registerPlugin(ScrollTrigger);

interface UseLenisOptions {
  orientation?: "vertical" | "horizontal";
  wrapper?: HTMLElement | null;
  content?: HTMLElement | null;
  enabled?: boolean;
}

/**
 * Single smooth-scroll engine (Lenis) synced to GSAP ScrollTrigger.
 * Disabled automatically on coarse pointers and prefers-reduced-motion.
 */
export function useLenis(options: UseLenisOptions = {}) {
  const { orientation = "vertical", wrapper, content, enabled = true } = options;
  const lenisRef = useRef<Lenis | null>(null);
  const { registerLenis } = useTransition();

  useEffect(() => {
    if (!enabled) return;
    if (orientation === "horizontal" && (!wrapper || !content)) return;

    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (isReduced || isCoarse) return;

    const lenis = new Lenis({
      orientation,
      gestureOrientation: orientation === "horizontal" ? "both" : "vertical",
      smoothWheel: true,
      duration: 1.05,
      ...(wrapper ? { wrapper } : {}),
      ...(content ? { content } : {}),
    });

    lenisRef.current = lenis;
    registerLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    let cancelled = false;
    ScrollTrigger.refresh();
    document.fonts?.ready.then(() => {
      if (!cancelled) {
        lenis.resize();
        ScrollTrigger.refresh();
      }
    });

    return () => {
      cancelled = true;
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
      registerLenis(null);
    };
  }, [orientation, wrapper, content, enabled, registerLenis]);

  return lenisRef;
}
