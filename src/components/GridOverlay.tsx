import { useTransition } from "../context/TransitionContext";

export function GridOverlay() {
  const { gridVisible } = useTransition();
  if (!gridVisible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none flex justify-center gap-[1.6vw] px-[2vw]"
      style={{ zIndex: "var(--z-grid)", opacity: 0.065 }}
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="h-full flex-1"
          style={{ backgroundColor: "var(--ink-primary)" }}
        />
      ))}
    </div>
  );
}
