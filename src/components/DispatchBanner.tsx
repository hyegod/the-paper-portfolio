import { useState } from "react";
import { useTransition } from "../context/TransitionContext";
import { PROFILE } from "../data/portfolio";

/**
 * Original Broadsheet Closing Callout + Subtle Dateline Ribbon.
 */
export function DispatchBanner() {
  const { openContact } = useTransition();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const ribbonItems = Array.from({ length: 6 });

  return (
    <section
      aria-label="Project inquiry desk"
      className="w-full border-t"
      style={{ borderColor: "var(--ink-primary)", marginTop: "clamp(16px, 2.5vw, 36px)" }}
    >
      {/* Subtle dateline ribbon */}
      <div
        className="marquee-wrapper w-full overflow-hidden border-b"
        style={{
          borderColor: "var(--rule-mid)",
          backgroundColor: "var(--ink-primary)",
          color: "var(--paper-base)",
        }}
      >
        <div className="marquee-track py-2">
          {ribbonItems.map((_, idx) => (
            <span
              key={idx}
              aria-hidden={idx > 0}
              className="font-display font-extrabold uppercase text-xs sm:text-sm tracking-[0.16em] whitespace-nowrap pr-8 inline-flex items-center gap-4"
            >
              <span>Open for Select Collaborations</span>
              <span className="text-[#c03f13]" aria-hidden="true">◆</span>
              <span>{PROFILE.location} &amp; Remote</span>
              <span className="text-[#c03f13]" aria-hidden="true">◆</span>
              <span>Edition {PROFILE.editionDate}</span>
              <span className="text-[#c03f13]" aria-hidden="true">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* Asymmetric closing panel */}
      <div className="safe-px py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4 min-w-0">
          <p className="font-display font-extrabold uppercase text-xs tracking-[0.16em] text-[#c03f13]">
            Next Edition · Inquiries
          </p>
          <h2 className="font-editorial font-normal normal-case tracking-[-0.015em] text-[clamp(1.9rem,4.4vw,3.6rem)] leading-[1.08] max-w-[22ch]">
            Have a digital publication, brand site, or interactive build in mind?
          </h2>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="font-body text-sm sm:text-base px-3 py-2 border border-[var(--rule-mid)] bg-[var(--paper-tint)] min-w-0 break-all">
              {PROFILE.email}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-2 min-h-[44px] border border-[#1d1d1b] font-display font-extrabold uppercase text-xs tracking-[0.12em] hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors shrink-0"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <button
            type="button"
            data-magnetic
            data-cursor="WRITE"
            onClick={() => openContact("Project Collaboration")}
            className="oval-cta"
          >
            <span className="oval-label">Start Dispatch</span>
            <span className="oval-arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
