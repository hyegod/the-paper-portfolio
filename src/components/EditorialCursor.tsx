import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Custom editorial ink cursor for fine desktop pointers only.
 * Zero React state updates on pointermove; uses gsap.quickTo for 60fps tracking.
 */
export function EditorialCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const labelEl = labelRef.current;
    if (!dot || !labelEl) return;

    const xTo = gsap.quickTo(dot, "x", { duration: 0.22, ease: "power3.out" });
    const yTo = gsap.quickTo(dot, "y", { duration: 0.22, ease: "power3.out" });
    let visible = false;
    let currentLabel = "";
    let darkTheme = false;

    const applyStyle = (label: string, isDark: boolean) => {
      currentLabel = label;
      darkTheme = isDark;
      labelEl.textContent = label === "HIDE" ? "" : label;

      if (label === "HIDE") {
        gsap.to(dot, { opacity: 0, scale: 0.5, duration: 0.16, overwrite: "auto" });
        return;
      }

      if (label) {
        gsap.to(dot, {
          width: 68,
          height: 28,
          borderRadius: 999,
          backgroundColor: isDark ? "#cdc6be" : "#1d1d1b",
          borderColor: isDark ? "#cdc6be" : "#1d1d1b",
          color: isDark ? "#1d1d1b" : "#cdc6be",
          opacity: visible ? 1 : 0,
          scale: 1,
          duration: 0.22,
          ease: "power3.out",
          overwrite: "auto",
        });
      } else {
        gsap.to(dot, {
          width: 14,
          height: 14,
          borderRadius: 999,
          backgroundColor: "transparent",
          borderColor: isDark ? "#cdc6be" : "#1d1d1b",
          color: isDark ? "#cdc6be" : "#1d1d1b",
          opacity: visible ? 0.9 : 0,
          scale: 1,
          duration: 0.2,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!visible) {
        visible = true;
        gsap.set(dot, { x: e.clientX, y: e.clientY });
        applyStyle(currentLabel, darkTheme);
      } else {
        xTo(e.clientX);
        yTo(e.clientY);
      }
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;
      const cursorHost = target.closest<HTMLElement>("[data-cursor]");
      const themeHost = target.closest<HTMLElement>("[data-cursor-theme='dark']");
      const nextLabel = cursorHost?.dataset.cursor ?? "";
      const nextDark = Boolean(themeHost);
      if (nextLabel !== currentLabel || nextDark !== darkTheme) {
        applyStyle(nextLabel, nextDark);
      }
    };

    const onDown = () => {
      if (!visible) return;
      gsap.to(dot, { scale: 0.84, duration: 0.12, ease: "power2.out", overwrite: "auto" });
    };

    const onUp = () => {
      if (!visible) return;
      gsap.to(dot, { scale: 1, duration: 0.25, ease: "elastic.out(1, 0.5)", overwrite: "auto" });
    };

    const onLeave = () => {
      visible = false;
      gsap.to(dot, { opacity: 0, duration: 0.18, overwrite: "auto" });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none flex items-center justify-center border-[1.5px]"
      style={{
        width: 14,
        height: 14,
        borderRadius: 999,
        borderColor: "var(--ink-primary)",
        transform: "translate(-50%, -50%)",
        zIndex: "var(--z-cursor)" as unknown as number,
        opacity: 0,
        willChange: "transform, width, height",
      }}
    >
      <span
        ref={labelRef}
        className="font-display font-extrabold uppercase text-[11px] tracking-[0.12em] leading-none whitespace-nowrap select-none"
      />
    </div>
  );
}
