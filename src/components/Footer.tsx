import { useTransition } from "../context/TransitionContext";
import { PROFILE } from "../data/portfolio";
import { PostageStamp } from "./PostageStamp";

const FOOTER_ROUTES = [
  { label: "Index", to: "/" },
  { label: "Archive", to: "/work" },
  { label: "Studio", to: "/about" },
  { label: "Legal", to: "/legal" },
];

export function Footer() {
  const { navigateWithCurtain, bwMode, toggleBwMode, gridVisible, toggleGrid } = useTransition();

  const go = (to: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    void navigateWithCurtain(to, {
      color: to === "/work" ? "#cdc6be" : "#1d1d1b",
      horizontal: to === "/work",
    });
  };

  return (
    <footer
      className="w-full pt-6 safe-px safe-pb border-t"
      style={{
        borderColor: "var(--rule-mid)",
        zIndex: "var(--z-footer)",
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-4 items-center">
        {/* Zone 1: Brand + Archival Toggles */}
        <div className="md:col-span-5 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
          <a
            href="/"
            onClick={go("/")}
            className="font-display font-extrabold uppercase text-xl md:text-2xl tracking-tight leading-none hover:text-[#c03f13] transition-colors min-h-[44px] inline-flex items-center gap-2"
          >
            <span>{PROFILE.masthead}©</span>
            <PostageStamp compact />
          </a>

          <span aria-hidden="true" className="opacity-30 hidden sm:inline">|</span>

          <button
            type="button"
            onClick={toggleBwMode}
            aria-pressed={bwMode}
            className="text-xs font-display font-extrabold uppercase tracking-wider px-3 py-1.5 min-h-[44px] border border-[var(--rule-mid)] hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors"
          >
            {bwMode ? "Color Ink" : "B&W Ink"}
          </button>

          <button
            type="button"
            onClick={toggleGrid}
            aria-pressed={gridVisible}
            className="hidden sm:inline-flex items-center text-xs font-display font-extrabold uppercase tracking-wider px-3 py-1.5 min-h-[44px] border border-[var(--rule-mid)] hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors"
          >
            {gridVisible ? "Hide Grid [G]" : "Grid [G]"}
          </button>
        </div>

        {/* Zone 2: Quick Routes */}
        <nav
          aria-label="Footer navigation"
          className="md:col-span-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1"
        >
          {FOOTER_ROUTES.map((item) => (
            <a
              key={item.to}
              href={item.to}
              onClick={go(item.to)}
              className="font-body text-sm underline underline-offset-4 hover:text-[#c03f13] transition-colors min-h-[44px] min-w-[44px] px-1.5 inline-flex items-center justify-center"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Socials */}
        <nav
          aria-label="Social links"
          className="md:col-span-4 flex flex-wrap items-center justify-center md:justify-end gap-x-3 gap-y-1"
        >
          {PROFILE.socials.map((soc, i) => (
            <span key={soc.label} className="inline-flex items-center gap-3">
              <a
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                className="font-display font-extrabold uppercase text-sm md:text-base tracking-wide hover:text-[#c03f13] transition-colors min-h-[44px] min-w-[44px] px-1 inline-flex items-center justify-center"
              >
                {soc.label}
              </a>
              {i < PROFILE.socials.length - 1 && (
                <span aria-hidden="true" className="opacity-40">
                  ·
                </span>
              )}
            </span>
          ))}
        </nav>
      </div>

      <p className="mt-4 pt-3 border-t border-[var(--rule-faint)] text-center md:text-left font-body text-xs opacity-70">
        {PROFILE.paperTitle} · {PROFILE.location} · Specimen Edition {PROFILE.editionDate}
      </p>
    </footer>
  );
}
