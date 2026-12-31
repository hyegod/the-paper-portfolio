export const CRITICAL_IMAGES = [
  "/images/portrait-main.jpg",
  "/images/portrait-side.jpg",
  "/images/proj-solaris.jpg",
  "/images/proj-monolith.jpg",
  "/images/proj-kinetika.jpg",
  "/images/craft-studio.jpg",
  "/images/editorial-sculpture.jpg",
] as const;

const CRITICAL_FONTS = [
  '800 1em "Big Shoulders Display"',
  '400 1em "Instrument Serif"',
  '400 1em "Newsreader"',
  '400 1em "UnifrakturMaguntia"',
] as const;

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.src = src;

    const finish = () => resolve();

    if (typeof img.decode === "function") {
      img.decode().then(finish).catch(() => {
        if (img.complete) finish();
        else {
          img.onload = finish;
          img.onerror = finish;
        }
      });
    } else if (img.complete) {
      finish();
    } else {
      img.onload = finish;
      img.onerror = finish;
    }
  });
}

function waitForWindowLoad(): Promise<void> {
  if (typeof document === "undefined" || document.readyState === "complete") {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    window.addEventListener("load", () => resolve(), { once: true });
  });
}

function waitForCssTokens(): Promise<void> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return Promise.resolve();
  }
  const hasTokens = () =>
    getComputedStyle(document.documentElement).getPropertyValue("--paper-base").trim().length > 0;

  if (hasTokens()) return Promise.resolve();

  return new Promise((resolve) => {
    const check = () => {
      if (hasTokens()) resolve();
      else requestAnimationFrame(check);
    };
    requestAnimationFrame(check);
  });
}

async function waitForFontsAndStyles(): Promise<void> {
  await Promise.all([waitForWindowLoad(), waitForCssTokens()]);

  if (typeof document === "undefined" || !document.fonts) return;

  await Promise.all(
    CRITICAL_FONTS.map((fontSpec) =>
      document.fonts.load(fontSpec).catch(() => undefined),
    ),
  );
  await document.fonts.ready.catch(() => undefined);
}

async function waitForActiveDomImages(): Promise<void> {
  if (typeof document === "undefined") return;
  const domImgs = Array.from(document.querySelectorAll<HTMLImageElement>("img")).filter(
    (img) => Boolean(img.getAttribute("src")),
  );
  await Promise.all(
    domImgs.map((img) => {
      if (img.complete && img.naturalWidth > 0) {
        return typeof img.decode === "function" ? img.decode().catch(() => undefined) : Promise.resolve();
      }
      return new Promise<void>((resolve) => {
        const done = () => resolve();
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
      });
    }),
  );
}

export interface PreloadOptions {
  /** Minimum deliberate settle duration so styles, fonts, and layout paint cleanly before reveal. */
  minDurationMs?: number;
  /** Maximum safety wait so slow or offline networks never block reveal indefinitely. */
  timeoutMs?: number;
}

/**
 * Silently preloads & decodes critical stylesheets, webfonts, and images before revealing the page.
 * Holds a brief minimum settle window so content & typography are 100% styled before the curtain lifts.
 */
export async function preloadSiteAssets(options: PreloadOptions = {}): Promise<void> {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const minDurationMs = reduced ? 0 : (options.minDurationMs ?? 950);
  const timeoutMs = options.timeoutMs ?? 4500;

  const minDelay =
    minDurationMs > 0
      ? new Promise<void>((resolve) => window.setTimeout(resolve, minDurationMs))
      : Promise.resolve();

  const assetsReady = Promise.all([
    waitForFontsAndStyles(),
    Promise.all(CRITICAL_IMAGES.map(preloadImage)),
    waitForActiveDomImages(),
  ]).then(() => undefined);

  const timeout = new Promise<void>((resolve) => {
    window.setTimeout(resolve, timeoutMs);
  });

  await Promise.all([minDelay, Promise.race([assetsReady, timeout])]);

  // Let decoded bitmaps, CSS variables, and final font metrics commit to two rendered frames
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });
}
