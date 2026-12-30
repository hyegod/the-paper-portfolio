import { useEffect, useRef } from "react";
import { NewspaperNav } from "../components/NewspaperNav";
import { DispatchBanner } from "../components/DispatchBanner";
import { Footer } from "../components/Footer";
import { PROFILE } from "../data/portfolio";
import { useLenis } from "../lib/useLenis";
import { useEditorialMotion } from "../lib/useEditorialMotion";

export function LegalPage() {
  useLenis({ orientation: "vertical" });
  const mainRef = useRef<HTMLElement | null>(null);
  useEditorialMotion(mainRef);

  useEffect(() => {
    document.title = `Legal : ${PROFILE.paperTitle}`;
  }, []);

  return (
    <div className="min-h-[100dvh]">
      <NewspaperNav />

      <main ref={mainRef} id="main-content" className="w-full overflow-x-clip">
        <section className="safe-px pt-6 md:pt-8 pb-10">
          <div data-reveal="mask" className="masthead-banner w-full mb-8">
            <h1
              className="w-full text-center font-display font-extrabold uppercase tracking-[-0.025em] leading-[0.9]"
              style={{ fontSize: "clamp(2.35rem, 12vw, 12rem)" }}
            >
              Legal Notice
            </h1>
          </div>

          <p
            data-reveal="mask"
            className="font-editorial text-[clamp(1.5rem,3.4vw,3.1rem)] leading-[1.15] max-w-[32ch] mb-10 md:mb-12"
          >
            This portfolio is an original specimen edition created for {PROFILE.name}. All
            dummy project names, clients, notes, and email placeholders can be replaced prior to
            public launch.
          </p>

          <div
            data-reveal="stagger"
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0 relative pt-8 md:pt-10"
          >
            <div
              data-reveal="rule"
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-px"
              style={{ backgroundColor: "var(--rule-mid)" }}
            />
            <article data-stagger-item className="md:pr-10 md:border-r border-[var(--rule-mid)] space-y-4">
              <h2 className="font-display font-extrabold uppercase text-[clamp(1.8rem,3.4vw,3rem)] leading-[0.9]">
                Specimen &amp; Privacy Notice
              </h2>
              <p className="dropcap font-body text-base md:text-lg leading-[1.6] opacity-90">
                When visiting this local specimen site, no analytics trackers, cookies, or
                third-party advertising pixels are loaded. The contact dispatch dialog validates
                entries purely in browser memory and does not transmit data externally.
              </p>
              <p className="font-body text-base md:text-lg leading-[1.6] opacity-90">
                Before deploying publicly, update this section with your real legal entity,
                contact email, hosting provider, and privacy commitments.
              </p>
            </article>

            <article data-stagger-item className="md:pl-10 space-y-4">
              <h2 className="font-display font-extrabold uppercase text-[clamp(1.8rem,3.4vw,3rem)] leading-[0.9]">
                Colophon &amp; Type Credits
              </h2>
              <p className="dropcap font-body text-base md:text-lg leading-[1.6] opacity-90">
                Set in open-source Google Fonts: Big Shoulders Display for monumental broadsheet
                headers, Instrument Serif for editorial statements, Newsreader for readable body
                columns, and UnifrakturMaguntia for the paper masthead.
              </p>
              <p className="font-body text-base md:text-lg leading-[1.6] opacity-90">
                Built with React, Vite, Tailwind CSS, Lenis smooth scroll, GSAP motion
                choreography, and an original on-demand OGL WebGL torn-paper transition shader.
              </p>
            </article>
          </div>
        </section>

        <DispatchBanner />
        <Footer />
      </main>
    </div>
  );
}
