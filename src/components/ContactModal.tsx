import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useTransition } from "../context/TransitionContext";
import { PROFILE } from "../data/portfolio";

const SCOPES = ["Editorial Portfolio", "Brand & Web System", "Creative Development", "Other Inquiry"];

export function ContactModal() {
  const { contactOpen, contactSubject, closeContact } = useTransition();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState(SCOPES[0]);
  const [brief, setBrief] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const backdropRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const sentRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!contactOpen) return;
    setError("");
    setSubmitted(false);
    const focusTimer = window.setTimeout(() => nameRef.current?.focus(), 60);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && backdropRef.current && cardRef.current) {
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.28, ease: "power2.out" });
      gsap.fromTo(
        cardRef.current,
        { scale: 0.94, y: 24, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.42, ease: "expo.out", clearProps: "transform,opacity" },
      );
    }

    return () => window.clearTimeout(focusTimer);
  }, [contactOpen]);

  // Animate dispatch confirmation card
  useEffect(() => {
    if (!submitted || !sentRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      sentRef.current,
      { scale: 0.94, y: 12, opacity: 0 },
      { scale: 1, y: 0, opacity: 1, duration: 0.42, ease: "back.out(1.4)", clearProps: "transform,opacity" },
    );
  }, [submitted]);

  // Tab focus trap inside modal
  useEffect(() => {
    if (!contactOpen) return;
    const card = cardRef.current;
    if (!card) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const focusable = Array.from(
        card.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [contactOpen, submitted]);

  if (!contactOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name before sending the dispatch.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please provide a valid reply email address.");
      return;
    }
    if (brief.trim().length < 10) {
      setError("Please share at least a short sentence describing your project.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 flex items-center justify-center p-3 sm:p-4"
      style={{
        backgroundColor: "rgba(29, 29, 27, 0.72)",
        zIndex: "var(--z-modal)",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeContact();
      }}
    >
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        className="w-full max-w-2xl max-h-[92dvh] overflow-y-auto border-2 border-black p-1.5 sm:p-2"
        style={{
          backgroundColor: "var(--paper-base)",
          color: "var(--ink-primary)",
          borderRadius: "var(--radius-card)",
        }}
      >
        <div className="border border-dashed border-black/70 rounded-[8px] p-4 sm:p-6 md:p-8">
          <div className="flex items-start justify-between gap-3 border-b border-[var(--rule-mid)] pb-4 mb-5">
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.12em] font-body opacity-75 mb-1 break-words">
                Telegram Dispatch · {contactSubject}
              </p>
              <h2
                id="contact-modal-title"
                className="font-display font-extrabold text-[clamp(1.8rem,6.5vw,3.4rem)] leading-[0.9] uppercase"
              >
                Write to {PROFILE.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={closeContact}
              aria-label="Close contact dialog"
              className="w-11 h-11 flex items-center justify-center border border-[#1d1d1b] hover:bg-[#1d1d1b] hover:text-[#cdc6be] transition-colors shrink-0 font-display text-2xl leading-none"
            >
              ×
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 p-3 border border-[var(--rule-mid)] bg-[var(--paper-tint)]">
            <span className="font-body text-sm md:text-base min-w-0 break-all">{PROFILE.email}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-2 min-h-[44px] bg-[#1d1d1b] text-[#cdc6be] font-display uppercase tracking-wider text-sm hover:bg-[#c03f13] hover:text-white transition-colors shrink-0"
            >
              {copied ? "Copied!" : "Copy Email"}
            </button>
          </div>

          {submitted ? (
            <div ref={sentRef} className="py-8 text-center border border-[var(--rule-mid)] bg-[var(--paper-deep)] px-6">
              <p className="badge-new mb-3">Specimen Recorded</p>
              <h3 className="font-display text-3xl md:text-4xl uppercase mb-2">
                Dispatch Logged Locally
              </h3>
              <p className="font-body text-base md:text-lg max-w-md mx-auto mb-6 opacity-90">
                Thank you, {name}. This dummy portfolio edition validates and logs your brief on
                the client side without transmitting external mail.
              </p>
              <button
                type="button"
                onClick={() => {
                  setName("");
                  setEmail("");
                  setBrief("");
                  setSubmitted(false);
                  closeContact();
                }}
                className="px-6 py-3 min-h-[44px] border border-[#1d1d1b] bg-[#1d1d1b] text-[#cdc6be] font-display uppercase tracking-wider text-lg hover:bg-transparent hover:text-[#1d1d1b] transition-colors"
              >
                Return to Paper
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div
                  role="alert"
                  className="p-3 text-sm font-body border border-[#c03f13] bg-[#c03f13]/10 text-[#7d2407]"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="dispatch-name" className="block font-display uppercase text-sm tracking-wider mb-1">
                    Your Name
                  </label>
                  <input
                    ref={nameRef}
                    id="dispatch-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full min-h-[44px] px-3 py-2 bg-transparent border border-[#1d1d1b] font-body text-base focus:bg-[#d3cbc2]"
                  />
                </div>

                <div>
                  <label htmlFor="dispatch-email" className="block font-display uppercase text-sm tracking-wider mb-1">
                    Reply Email
                  </label>
                  <input
                    id="dispatch-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full min-h-[44px] px-3 py-2 bg-transparent border border-[#1d1d1b] font-body text-base focus:bg-[#d3cbc2]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="dispatch-scope" className="block font-display uppercase text-sm tracking-wider mb-1">
                  Project Scope
                </label>
                <select
                  id="dispatch-scope"
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 bg-[var(--paper-base)] border border-[#1d1d1b] font-body text-base"
                >
                  {SCOPES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="dispatch-brief" className="block font-display uppercase text-sm tracking-wider mb-1">
                  Brief / Dispatch Note
                </label>
                <textarea
                  id="dispatch-brief"
                  rows={4}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Share goals, timeline, and links..."
                  className="w-full px-3 py-2 bg-transparent border border-[#1d1d1b] font-body text-base focus:bg-[#d3cbc2] resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <p className="text-xs font-body opacity-70">
                  Demo form only: no messages leave your browser.
                </p>
                <button
                  type="submit"
                  className="px-8 py-3 min-h-[48px] bg-[#1d1d1b] text-[#cdc6be] font-display uppercase text-xl tracking-wide hover:bg-[#c03f13] hover:text-white transition-colors"
                >
                  Send Dispatch
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
