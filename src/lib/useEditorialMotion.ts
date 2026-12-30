import { useEffect } from "react";
import type { DependencyList, RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable GSAP + ScrollTrigger editorial motion system.
 * Uses gsap.context() for clean route teardown and bypasses immediately under prefers-reduced-motion.
 */
export function useEditorialMotion(
  scopeRef: RefObject<HTMLElement | null>,
  deps: DependencyList = [],
): void {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const magnetCleanups: Array<() => void> = [];
    let unmounted = false;

    const ctx = gsap.context(() => {
      // 1. Masked display heading / copy reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal="mask"]').forEach((el) => {
        gsap.from(el, {
          clipPath: "inset(0% 0% 100% 0%)",
          y: 26,
          opacity: 0.001,
          duration: 0.78,
          ease: "expo.out",
          clearProps: "clipPath,transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        });
      });

      // 2. Framed photographic plate curtain-wipes + inner image settle
      gsap.utils.toArray<HTMLElement>('[data-reveal="plate"]').forEach((plate) => {
        const innerImg = plate.querySelector("img");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: plate,
            start: "top 90%",
            once: true,
          },
        });
        tl.from(plate, {
          clipPath: "inset(12% 0% 0% 0%)",
          opacity: 0,
          duration: 0.85,
          ease: "expo.out",
          clearProps: "clipPath,opacity",
        });
        if (innerImg && !plate.hasAttribute("data-parallax")) {
          tl.from(
            innerImg,
            {
              scale: 1.12,
              duration: 1.05,
              ease: "expo.out",
              clearProps: "transform",
            },
            "<",
          );
        }
      });

      // 3. Staggered child entrances
      gsap.utils.toArray<HTMLElement>('[data-reveal="stagger"]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-stagger-item]");
        if (!items.length) return;
        gsap.from(items, {
          y: 26,
          opacity: 0,
          duration: 0.68,
          stagger: 0.065,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: group,
            start: "top 90%",
            once: true,
          },
        });
      });

      // 4. Hairline ink rule horizontal draw
      gsap.utils.toArray<HTMLElement>('[data-reveal="rule"]').forEach((rule) => {
        gsap.from(rule, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.85,
          ease: "expo.inOut",
          clearProps: "transform",
          scrollTrigger: {
            trigger: rule,
            start: "top 94%",
            once: true,
          },
        });
      });

      // 5. Subtle bounded vertical parallax (< 5% per editorial-portfolio-chapters)
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((wrap) => {
        const img = wrap.querySelector("img");
        if (!img) return;
        gsap.fromTo(
          img,
          { yPercent: -4, scale: 1.08 },
          {
            yPercent: 4,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      // 6. Broadsheet edition number roll-up
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        if (Number.isNaN(target)) return;
        const pad = Number(el.dataset.countPad ?? 2);
        const state = { val: 0 };
        gsap.to(state, {
          val: target,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.round(state.val)).padStart(pad, "0");
          },
          onComplete: () => {
            el.textContent = String(target).padStart(pad, "0");
          },
        });
      });

      // 7. Magnetic hover pull for CTAs & stamps (fine desktop pointer only)
      if (finePointer) {
        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
          const inner = el.querySelector<HTMLElement>(".oval-label, svg");
          const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
          const ixTo = inner ? gsap.quickTo(inner, "x", { duration: 0.38, ease: "power3.out" }) : null;
          const iyTo = inner ? gsap.quickTo(inner, "y", { duration: 0.38, ease: "power3.out" }) : null;

          const onMove = (e: PointerEvent) => {
            const rect = el.getBoundingClientRect();
            const relX = (e.clientX - (rect.left + rect.width / 2)) / Math.max(1, rect.width / 2);
            const relY = (e.clientY - (rect.top + rect.height / 2)) / Math.max(1, rect.height / 2);
            xTo(gsap.utils.clamp(-9, 9, relX * 9));
            yTo(gsap.utils.clamp(-9, 9, relY * 9));
            if (ixTo && iyTo) {
              ixTo(gsap.utils.clamp(-4, 4, relX * 4));
              iyTo(gsap.utils.clamp(-4, 4, relY * 4));
            }
          };

          const onLeave = () => {
            gsap.to(el, { x: 0, y: 0, duration: 0.65, ease: "elastic.out(1, 0.5)", overwrite: "auto" });
            if (inner) {
              gsap.to(inner, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.5)", overwrite: "auto" });
            }
          };

          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);
          magnetCleanups.push(() => {
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerleave", onLeave);
          });
        });
      }
    }, scope);

    ScrollTrigger.refresh();
    document.fonts?.ready.then(() => {
      if (!unmounted) ScrollTrigger.refresh();
    });

    const imgLoadHandlers: Array<() => void> = [];
    scope.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
      if (!img.complete) {
        const onLoad = () => {
          if (!unmounted) ScrollTrigger.refresh();
        };
        img.addEventListener("load", onLoad, { once: true });
        imgLoadHandlers.push(() => img.removeEventListener("load", onLoad));
      }
    });

    return () => {
      unmounted = true;
      imgLoadHandlers.forEach((fn) => fn());
      magnetCleanups.forEach((fn) => fn());
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
