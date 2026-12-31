import { useCallback, useLayoutEffect, useRef } from "react";
import type { CSSProperties, ElementType, ReactNode } from "react";

interface FitTextLineProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  minSize?: number;
  maxSize?: number;
  /** Slight safety factor (<1) prevents subpixel right-edge clipping on bold glyphs/punctuation. */
  fitRatio?: number;
}

/**
 * Scales a single display line cleanly so its rendered width matches 100% of its parent column
 * (e.g. flush with the portrait frame below/above it) across every breakpoint from 320px to 2560px.
 */
export function FitTextLine({
  children,
  as: Tag = "span",
  className = "",
  style,
  minSize = 24,
  maxSize = 360,
  fitRatio = 0.992,
}: FitTextLineProps) {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLElement | null>(null);

  const fit = useCallback(() => {
    const box = boxRef.current;
    const text = textRef.current;
    if (!box || !text) return;

    const cs = getComputedStyle(box);
    const avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (avail <= 0) return;

    const currentSize = parseFloat(getComputedStyle(text).fontSize) || 64;
    const measuredW = text.getBoundingClientRect().width;
    if (measuredW <= 0) return;

    let nextSize = Math.min(maxSize, Math.max(minSize, currentSize * (avail / measuredW) * fitRatio));
    text.style.fontSize = `${nextSize.toFixed(2)}px`;

    // Second pass corrects subtle optical kerning shifts after large jumps
    const refinedW = text.getBoundingClientRect().width;
    if (refinedW > 0 && Math.abs(refinedW - avail * fitRatio) > 1.5) {
      nextSize = Math.min(maxSize, Math.max(minSize, nextSize * (avail / refinedW) * fitRatio));
      text.style.fontSize = `${nextSize.toFixed(2)}px`;
    }
  }, [fitRatio, maxSize, minSize]);

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    fit();

    let unmounted = false;
    let rafId = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!unmounted) fit();
      });
    });
    ro.observe(box);

    document.fonts?.ready.then(() => {
      if (!unmounted) fit();
    });

    return () => {
      unmounted = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [fit, children]);

  return (
    <div ref={boxRef} className="w-full overflow-x-clip">
      <Tag
        ref={textRef}
        className={`block w-fit mx-auto whitespace-nowrap ${className}`}
        style={{ fontSize: "64px", ...style }}
      >
        {children}
      </Tag>
    </div>
  );
}

interface FitTextStackProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  lastLineClassName?: string;
  minSize?: number;
  maxSize?: number;
  fitRatio?: number;
}

/**
 * Renders multiple stacked display lines at ONE uniform font size scaled so the widest line
 * sits 100% flush with the column width.
 */
export function FitTextStack({
  lines,
  className = "",
  lineClassName = "",
  lastLineClassName = "",
  minSize = 24,
  maxSize = 180,
  fitRatio = 0.992,
}: FitTextStackProps) {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const lineRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const fit = useCallback(() => {
    const box = boxRef.current;
    const nodes = lineRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (!box || !nodes.length) return;

    const cs = getComputedStyle(box);
    const avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (avail <= 0) return;

    const currentSize = parseFloat(getComputedStyle(nodes[0]).fontSize) || 64;
    let widest = 0;
    nodes.forEach((n) => {
      widest = Math.max(widest, n.getBoundingClientRect().width);
    });
    if (widest <= 0) return;

    let nextSize = Math.min(maxSize, Math.max(minSize, currentSize * (avail / widest) * fitRatio));
    nodes.forEach((n) => {
      n.style.fontSize = `${nextSize.toFixed(2)}px`;
    });

    let refinedWidest = 0;
    nodes.forEach((n) => {
      refinedWidest = Math.max(refinedWidest, n.getBoundingClientRect().width);
    });
    if (refinedWidest > 0 && Math.abs(refinedWidest - avail * fitRatio) > 1.5) {
      nextSize = Math.min(maxSize, Math.max(minSize, nextSize * (avail / refinedWidest) * fitRatio));
      nodes.forEach((n) => {
        n.style.fontSize = `${nextSize.toFixed(2)}px`;
      });
    }
  }, [fitRatio, maxSize, minSize]);

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    fit();

    let unmounted = false;
    let rafId = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!unmounted) fit();
      });
    });
    ro.observe(box);

    document.fonts?.ready.then(() => {
      if (!unmounted) fit();
    });

    return () => {
      unmounted = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [fit, lines]);

  return (
    <div ref={boxRef} data-reveal="stagger" className={`w-full overflow-x-clip ${className}`}>
      {lines.map((line, idx) => (
        <p key={line} data-stagger-item className="m-0 leading-[0.88]">
          <span
            ref={(el) => {
              lineRefs.current[idx] = el;
            }}
            className={`block w-fit whitespace-nowrap ${lineClassName} ${
              idx === lines.length - 1 ? lastLineClassName : ""
            }`}
            style={{ fontSize: "64px" }}
          >
            {line}
          </span>
        </p>
      ))}
    </div>
  );
}
