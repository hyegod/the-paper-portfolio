import { useTransition } from "../context/TransitionContext";
import { PROFILE } from "../data/portfolio";

interface NewspaperNavProps {
  mode?: "horizontal" | "vertical";
}

/**
 * Pure 3-part minimalist newspaper header (Location | Masthead | 2-line Hamburger).
 * Zero inline nav links because all navigation lives in the monumental MenuOverlay.
 */
export function NewspaperNav({ mode = "horizontal" }: NewspaperNavProps) {
  const { menuOpen, toggleMenu, navigateWithCurtain } = useTransition();

  const handleHome = (e: React.MouseEvent) => {
    e.preventDefault();
    void navigateWithCurtain("/", { color: "#1d1d1b" });
  };

  if (mode === "vertical") {
    return (
      <>
        {/* Desktop left-edge vertical sidebar rail (for /work horizontal bookshelf) */}
        <header
          className="hidden lg:flex fixed top-0 left-0 bottom-0 flex-col items-center justify-between py-6 border-r"
          style={{
            width: "var(--work-rail-w)",
            backgroundColor: menuOpen ? "var(--ink-primary)" : "var(--paper-base)",
            borderColor: menuOpen ? "rgba(205,198,190,0.22)" : "var(--rule-mid)",
            color: menuOpen ? "var(--paper-base)" : "var(--ink-primary)",
            zIndex: "var(--z-nav)",
            transition: "background-color 280ms ease, color 280ms ease, border-color 280ms ease",
          }}
        >
          <HamburgerButton menuOpen={menuOpen} onToggle={toggleMenu} barWidth="w-7" />

          <a
            href="/"
            onClick={handleHome}
            className="font-masthead writing-vertical rotate-180 text-xl tracking-wide whitespace-nowrap hover:opacity-75 transition-opacity"
            aria-label={`${PROFILE.paperTitle} home`}
          >
            {PROFILE.paperTitle}
          </a>

          <span className="writing-vertical rotate-180 text-xs font-body tracking-wide opacity-80 whitespace-nowrap">
            {PROFILE.location}
          </span>
        </header>

        {/* Tablet/Mobile top horizontal bar */}
        <div className="lg:hidden">
          <HorizontalNavBar
            menuOpen={menuOpen}
            onToggleMenu={toggleMenu}
            onGoHome={handleHome}
          />
        </div>
      </>
    );
  }

  return (
    <HorizontalNavBar
      menuOpen={menuOpen}
      onToggleMenu={toggleMenu}
      onGoHome={handleHome}
    />
  );
}

function HorizontalNavBar({
  menuOpen,
  onToggleMenu,
  onGoHome,
}: {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onGoHome: (e: React.MouseEvent) => void;
}) {
  return (
    <header
      className="sticky top-0 left-0 right-0 flex items-center justify-between gap-2 safe-px border-b"
      style={{
        height: "var(--nav-h)",
        backgroundColor: menuOpen ? "var(--ink-primary)" : "var(--paper-base)",
        borderColor: menuOpen ? "rgba(205,198,190,0.22)" : "var(--rule-mid)",
        color: menuOpen ? "var(--paper-base)" : "var(--ink-primary)",
        zIndex: "var(--z-nav)",
        transition: "background-color 280ms ease, color 280ms ease, border-color 280ms ease",
      }}
    >
      {/* Left: Dateline location */}
      <div className="flex-1 flex items-center min-w-0">
        <span className="hidden sm:inline text-sm md:text-[15px] font-body tracking-tight opacity-85 whitespace-nowrap">
          {PROFILE.location}
        </span>
        <span className="sm:hidden text-[11px] font-body tracking-tight opacity-80 whitespace-nowrap">
          JKT, ID
        </span>
      </div>

      {/* Center: Fraktur wordmark */}
      <div className="flex items-center justify-center shrink-0">
        <a
          href="/"
          onClick={onGoHome}
          className="font-masthead text-[clamp(1.08rem,4.6vw,1.65rem)] leading-none whitespace-nowrap hover:opacity-75 transition-opacity min-h-[44px] inline-flex items-center"
          aria-label={`${PROFILE.paperTitle} home`}
        >
          {PROFILE.paperTitle}
        </a>
      </div>

      {/* Right: Pure borderless 2-line hamburger */}
      <div className="flex-1 flex items-center justify-end min-w-0">
        <HamburgerButton menuOpen={menuOpen} onToggle={onToggleMenu} />
      </div>
    </header>
  );
}

export function HamburgerButton({
  menuOpen,
  onToggle,
  barWidth = "w-8",
}: {
  menuOpen: boolean;
  onToggle: () => void;
  barWidth?: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={menuOpen}
      data-cursor={menuOpen ? "CLOSE" : "MENU"}
      className="nav-link relative flex flex-col items-center justify-center w-11 h-11 group bg-transparent border-0 p-0 shrink-0"
    >
      <span
        className={`block h-[1.75px] ${barWidth} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:translate-x-[4px]`}
        style={{
          backgroundColor: "currentColor",
          transform: menuOpen ? "translateY(1px) rotate(45deg)" : "translateY(-4px)",
        }}
      />
      <span
        className={`block h-[1.75px] ${barWidth} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:-translate-x-[4px]`}
        style={{
          backgroundColor: "currentColor",
          transform: menuOpen ? "translateY(-1px) rotate(-45deg)" : "translateY(4px)",
        }}
      />
    </button>
  );
}
