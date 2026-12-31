import { useEffect, useRef } from "react";
import { NewspaperNav } from "../components/NewspaperNav";
import { Footer } from "../components/Footer";
import { useTransition } from "../context/TransitionContext";
import { PROFILE } from "../data/portfolio";
import { useEditorialMotion } from "../lib/useEditorialMotion";

export function NotFoundPage() {
  const { navigateWithCurtain } = useTransition();
  const mainRef = useRef<HTMLElement | null>(null);
  useEditorialMotion(mainRef);

  useEffect(() => {
    document.title = `404 : ${PROFILE.paperTitle}`;
  }, []);

  return (
    <div
      className="min-h-[100dvh] flex flex-col justify-between"
      style={{ backgroundColor: "var(--paper-base)" }}
    >
      <NewspaperNav mode="horizontal" />

      <main
        ref={mainRef}
        id="main-content"
        className="flex-1 flex flex-col items-center justify-center text-center py-12 safe-px"
      >
        <div data-reveal="mask" className="masthead-banner w-full max-w-5xl mb-8">
          <h1
            className="w-full text-center font-display font-extrabold uppercase leading-[0.88]"
            style={{ fontSize: "clamp(2.5rem, 12.5vw, 10.5rem)" }}
          >
            404 · Torn Page
          </h1>
        </div>
        <p data-reveal="mask" className="font-editorial text-[clamp(1.4rem,3vw,2.6rem)] max-w-[30ch] mb-10">
          The sheet you requested is missing from this edition of {PROFILE.paperTitle}.
        </p>

        <div data-reveal="stagger" className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-2xl">
          <a
            href="/"
            data-stagger-item
            data-magnetic
            data-cursor="OPEN"
            onClick={(e) => {
              e.preventDefault();
              void navigateWithCurtain("/", { color: "#1d1d1b" });
            }}
            className="oval-cta"
          >
            <span className="oval-label">Return Index</span>
            <span className="oval-arrow" aria-hidden="true">→</span>
          </a>
          <a
            href="/work"
            data-stagger-item
            data-magnetic
            data-cursor="OPEN"
            onClick={(e) => {
              e.preventDefault();
              void navigateWithCurtain("/work", { color: "#1d1d1b", horizontal: true });
            }}
            className="oval-cta"
          >
            <span className="oval-label">Browse Work</span>
            <span className="oval-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
