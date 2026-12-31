import { useEffect, useRef, useState } from "react";
import { useTransition } from "../context/TransitionContext";
import type { GalleryItem } from "../data/portfolio";

interface GalleryDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  items: GalleryItem[];
  initialIndex?: number;
}

/**
 * Case study slide-out gallery drawer.
 * Locks body scroll & pauses Lenis cleanly via TransitionContext while open.
 */
export function GalleryDrawer({
  open,
  onClose,
  title,
  items,
  initialIndex = 0,
}: GalleryDrawerProps) {
  const { setOverlayLocked } = useTransition();
  const [index, setIndex] = useState(initialIndex);
  const panelRef = useRef<HTMLElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setOverlayLocked(open);
    return () => setOverlayLocked(false);
  }, [open, setOverlayLocked]);

  useEffect(() => {
    if (!open) {
      if (openerRef.current && openerRef.current.isConnected) {
        openerRef.current.focus();
        openerRef.current = null;
      }
      return;
    }

    if (document.activeElement instanceof HTMLElement && document.activeElement !== document.body) {
      openerRef.current = document.activeElement;
    }
    setIndex(Math.min(Math.max(0, initialIndex), Math.max(0, items.length - 1)));
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 80);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        setIndex((i) => (i + 1) % items.length);
      } else if (e.key === "ArrowLeft") {
        setIndex((i) => (i - 1 + items.length) % items.length);
      } else if (e.key === "Tab" && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex="0"]'),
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
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, items.length, initialIndex, onClose]);

  const current = items[index] ?? items[0];

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 transition-opacity duration-500"
        style={{
          backgroundColor: "rgba(29,29,27,0.62)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          zIndex: "var(--z-modal)",
        }}
      />

      {/* Slide-over panel (never pushes background page off-screen) */}
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${title} image gallery`}
        aria-hidden={!open}
        className="fixed top-0 right-0 bottom-0 w-full md:w-[min(64vw,820px)] border-l border-[#1d1d1b] flex flex-col justify-between p-4 sm:p-6 md:p-8 overflow-y-auto safe-pb"
        style={{
          height: "100dvh",
          backgroundColor: "var(--paper-base)",
          color: "var(--ink-primary)",
          zIndex: "calc(var(--z-modal) + 1)",
          transform: open ? "translateX(0%)" : "translateX(100%)",
          visibility: open ? "visible" : "hidden",
          pointerEvents: open ? "auto" : "none",
          transition: open
            ? "transform 520ms var(--ease-cubic-in-out), visibility 0ms linear 0ms"
            : "transform 520ms var(--ease-cubic-in-out), visibility 0ms linear 520ms",
        }}
      >
        <div className="flex items-start justify-between gap-3 border-b border-[var(--rule-mid)] pb-4">
          <div className="min-w-0">
            <p className="font-display text-xs uppercase tracking-[0.14em] opacity-75">
              Archive Plates · {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl uppercase leading-[0.9] mt-1">
              {title}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
            aria-label="Close gallery drawer"
            className="w-11 h-11 flex items-center justify-center border border-[#1d1d1b] hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors font-display text-2xl leading-none shrink-0"
          >
            ×
          </button>
        </div>

        <div className="my-5 flex-1 flex flex-col justify-center gap-3">
          {current && (
            <>
              <div className="plate-frame border border-[#1d1d1b] aspect-[16/10] bg-[#beb5ab]">
                <div className="plate-zoom">
                  <img
                    key={`${index}-${current.src}`}
                    src={current.src}
                    alt={current.caption}
                    width={960}
                    height={600}
                    className="w-full h-full object-cover plate-crossfade"
                    style={{
                      objectPosition: current.objectPosition ?? "center center",
                      ...(current.imageFilter ? { ["--tone-filter" as string]: current.imageFilter } : {}),
                    }}
                  />
                </div>
              </div>
              <p className="font-body text-sm md:text-base opacity-85">{current.caption}</p>
            </>
          )}
        </div>

        <div className="space-y-4 border-t border-[var(--rule-mid)] pt-4">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              tabIndex={open ? 0 : -1}
              onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
              className="px-4 py-2.5 min-h-[44px] border border-[#1d1d1b] font-display uppercase text-sm tracking-wider hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors"
            >
              ← Prev
            </button>
            <button
              type="button"
              tabIndex={open ? 0 : -1}
              onClick={() => setIndex((i) => (i + 1) % items.length)}
              className="px-4 py-2.5 min-h-[44px] border border-[#1d1d1b] font-display uppercase text-sm tracking-wider hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors"
            >
              Next →
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {items.map((item, idx) => (
              <button
                key={item.caption}
                type="button"
                tabIndex={open ? 0 : -1}
                onClick={() => setIndex(idx)}
                aria-label={`View plate ${idx + 1}`}
                className="w-20 h-12 shrink-0 overflow-hidden border transition-opacity"
                style={{
                  borderColor: idx === index ? "var(--accent-vermilion)" : "var(--ink-primary)",
                  borderWidth: idx === index ? "2px" : "1px",
                  opacity: idx === index ? 1 : 0.6,
                }}
              >
                <img src={item.src} alt="" width={80} height={48} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
