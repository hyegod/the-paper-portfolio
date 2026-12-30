import { useTransition } from "../context/TransitionContext";

export function MarqueeCTA() {
  const { openContact } = useTransition();
  const items = Array.from({ length: 4 });

  return (
    <section
      aria-label="Project inquiry ticker"
      className="marquee-wrapper w-full overflow-hidden border-y"
      style={{
        borderColor: "var(--ink-primary)",
        marginTop: "clamp(20px, 3vw, 44px)",
      }}
    >
      <div className="marquee-track py-4 md:py-5">
        {items.map((_, idx) => (
          <div
            key={idx}
            className="flex items-center gap-5 md:gap-8 pr-5 md:pr-8 whitespace-nowrap"
            aria-hidden={idx > 0}
          >
            <span className="font-editorial text-[clamp(2.1rem,5.6vw,5.4rem)] leading-none tracking-[-0.02em]">
              Let’s create something together
            </span>
            <button
              type="button"
              data-cursor="WRITE"
              onClick={() => openContact("Project Collaboration")}
              tabIndex={idx === 0 ? 0 : -1}
              className="px-4 md:px-6 py-2 bg-[#1d1d1b] text-[#cdc6be] font-display font-extrabold uppercase text-[clamp(1.85rem,4.7vw,4.6rem)] leading-[0.86] hover:bg-[#c03f13] hover:text-white transition-colors"
            >
              Email Me
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
