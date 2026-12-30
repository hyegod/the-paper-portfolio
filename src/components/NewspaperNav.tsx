import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { useTransition } from "../context/TransitionContext";
import { PROFILE } from "../data/portfolio";

const NAV_LINKS = [
  { label: "Index", to: "/" },
  { label: "Archive", to: "/work" },
  { label: "Studio", to: "/about" },
  { label: "Legal", to: "/legal" },
];

function formatWibClock(): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date()) + " WIB";
  } catch {
    return "JAKARTA";
  }
}

/**
 * Original Broadsheet Dateline Header.
 * Top dateline scrolls away naturally; sticky primary bar stays compact and overflow-free down to 320px.
 */
export function NewspaperNav() {
  const { menuOpen, toggleMenu, navigateWithCurtain, openContact } = useTransition();
  const location = useLocation();
  const [clock, setClock] = useState<string>(() => formatWibClock());

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatWibClock()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const isActive = (to: string) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  const go = (to: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    void navigateWithCurtain(to, {
      color: to === "/work" ? "#cdc6be" : "#1d1d1b",
      horizontal: to === "/work",
    });
  };

  return (
    <>
      {/* Scrollable top broadsheet dateline strip (desktop/tablet only) */}
      <div
        className="hidden md:flex items-center justify-between border-b text-[11px] font-display uppercase tracking-[0.14em] safe-px py-1.5"
        style={{
          backgroundColor: "var(--paper-base)",
          borderColor: "var(--rule-faint)",
          color: "var(--ink-primary)",
        }}
      >
        <div className="flex items-center gap-3">
          <span>VOL. IV · NO. 26</span>
          <span aria-hidden="true" className="opacity-35">|</span>
          <span>{PROFILE.location}</span>
        </div>
        <div className="flex items-center gap-3">
          <span>{clock}</span>
          <span aria-hidden="true" className="opacity-35">|</span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full inline-block"
              style={{ backgroundColor: "var(--accent-vermilion)" }}
            />
            Specimen Edition {PROFILE.editionDate}
          </span>
        </div>
      </div>

      {/* Sticky double-ruled primary press bar */}
      <header
        className="sticky top-0 left-0 right-0 flex items-center justify-between gap-2 safe-px"
        style={{
          height: "var(--nav-h)",
          backgroundColor: menuOpen ? "var(--ink-primary)" : "var(--paper-base)",
          borderBottom: menuOpen
            ? "1px solid rgba(205,198,190,0.22)"
            : "3px double var(--ink-primary)",
          color: menuOpen ? "var(--paper-base)" : "var(--ink-primary)",
          zIndex: "var(--z-nav)",
          transition: "background-color 280ms ease, color 280ms ease, border-color 280ms ease",
        }}
      >
        {/* Left: Direct route links on tablet/desktop */}
        <nav
          aria-label="Primary quick navigation"
          className="hidden md:flex items-center gap-1 lg:gap-2 flex-1 min-w-0"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.to);
            const hideOnTablet = link.to === "/" || link.to === "/legal";
            return (
              <a
                key={link.to}
                href={link.to}
                onClick={go(link.to)}
                className={`${
                  hideOnTablet ? "hidden lg:inline-flex" : "inline-flex"
                } items-center gap-1.5 px-2.5 min-h-[44px] font-display font-extrabold uppercase text-sm tracking-[0.08em] hover:text-[#c03f13] transition-colors whitespace-nowrap`}
                style={{
                  opacity: active ? 1 : 0.72,
                }}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--accent-vermilion)" }}
                  />
                )}
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Center (md+) / Left (320px–767px): Fraktur Nameplate */}
        <div className="flex items-center md:justify-center flex-1 min-w-0">
          <a
            href="/"
            onClick={go("/")}
            className="font-masthead text-[clamp(1.08rem,5.2vw,1.62rem)] md:text-[clamp(1.25rem,2.2vw,1.68rem)] leading-none whitespace-nowrap truncate hover:opacity-75 transition-opacity min-h-[44px] inline-flex items-center"
            aria-label={`${PROFILE.paperTitle} home`}
          >
            {PROFILE.paperTitle}
          </a>
        </div>

        {/* Right: Quick Dispatch (desktop) + Labeled MENU button (all screens) */}
        <div className="flex items-center justify-end gap-2 shrink-0 md:flex-1">
          <button
            type="button"
            data-cursor="WRITE"
            onClick={() => openContact("Project Request")}
            className="hidden lg:inline-flex items-center px-3.5 min-h-[40px] border text-xs font-display font-extrabold uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
            style={{
              borderColor: menuOpen ? "rgba(205,198,190,0.4)" : "var(--rule-mid)",
              backgroundColor: "transparent",
              color: "currentColor",
            }}
          >
            Dispatch
          </button>

          <button
            type="button"
            onClick={toggleMenu}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="nav-link inline-flex items-center justify-center gap-2 px-3 min-h-[44px] min-w-[44px] border transition-colors shrink-0"
            style={{
              borderColor: menuOpen ? "rgba(205,198,190,0.45)" : "var(--ink-primary)",
              backgroundColor: menuOpen ? "rgba(205,198,190,0.08)" : "transparent",
            }}
          >
            <span className="font-display font-extrabold uppercase text-xs tracking-[0.12em] leading-none">
              {menuOpen ? "Close" : "Menu"}
            </span>
            <span aria-hidden="true" className="relative w-4 h-3 flex flex-col justify-center shrink-0">
              <span
                className="block h-[2px] w-4 transition-transform duration-300 ease-out"
                style={{
                  backgroundColor: "currentColor",
                  transform: menuOpen ? "translateY(1px) rotate(45deg)" : "translateY(-3px)",
                }}
              />
              <span
                className="block h-[2px] w-4 transition-transform duration-300 ease-out"
                style={{
                  backgroundColor: "currentColor",
                  transform: menuOpen ? "translateY(-1px) rotate(-45deg)" : "translateY(3px)",
                }}
              />
            </span>
          </button>
        </div>
      </header>
    </>
  );
}
