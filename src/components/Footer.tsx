import { useTransition } from "../context/TransitionContext";
import { PROFILE } from "../data/portfolio";
import { PostageStamp } from "./PostageStamp";

export function Footer() {
  const { navigateWithCurtain, bwMode, toggleBwMode, gridVisible, toggleGrid } = useTransition();

  return (
    <footer
      className="w-full pt-5 md:pt-7 safe-px safe-pb"
      style={{ zIndex: "var(--z-footer)" }}
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 sm:gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              void navigateWithCurtain("/", { color: "#1d1d1b" });
            }}
            className="font-display font-extrabold uppercase text-xl md:text-2xl tracking-tight leading-none hover:text-[#c03f13] transition-colors min-h-[44px] inline-flex items-center gap-2"
          >
            <span>{PROFILE.masthead}©</span>
            <PostageStamp compact />
          </a>

          <a
            href="/legal"
            onClick={(e) => {
              e.preventDefault();
              void navigateWithCurtain("/legal", { color: "#cdc6be" });
            }}
            className="font-body text-sm md:text-base underline underline-offset-4 hover:text-[#c03f13] transition-colors min-h-[44px] min-w-[44px] px-1 inline-flex items-center justify-center"
          >
            Legal
          </a>

          <span aria-hidden="true" className="opacity-35 hidden sm:inline">
            •
          </span>

          <button
            type="button"
            onClick={toggleBwMode}
            aria-pressed={bwMode}
            className="text-xs font-display font-extrabold uppercase tracking-wider px-2.5 py-1.5 min-h-[44px] border border-[var(--rule-mid)] hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors"
          >
            {bwMode ? "Color Ink" : "B&W Ink"}
          </button>

          <button
            type="button"
            onClick={toggleGrid}
            aria-pressed={gridVisible}
            className="hidden sm:inline-flex items-center text-xs font-display font-extrabold uppercase tracking-wider px-2.5 py-1.5 min-h-[44px] border border-[var(--rule-mid)] hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors"
          >
            {gridVisible ? "Hide Grid [G]" : "Grid [G]"}
          </button>
        </div>

        <nav
          aria-label="Social links"
          className="flex flex-wrap items-center justify-center md:justify-end gap-x-2.5 sm:gap-x-3 gap-y-1"
        >
          {PROFILE.socials.map((soc, i) => (
            <span key={soc.label} className="inline-flex items-center gap-2.5 sm:gap-3">
              <a
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                className="font-display font-extrabold uppercase text-sm sm:text-base md:text-lg tracking-wide hover:text-[#c03f13] transition-colors min-h-[44px] min-w-[44px] px-1 inline-flex items-center justify-center"
              >
                {soc.label}
              </a>
              {i < PROFILE.socials.length - 1 && (
                <span aria-hidden="true" className="opacity-45">
                  •
                </span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </footer>
  );
}
