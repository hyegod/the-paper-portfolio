export const CRITICAL_IMAGES = [
  "/images/portrait-main.jpg",
  "/images/portrait-side.jpg",
  "/images/proj-solaris.jpg",
  "/images/proj-monolith.jpg",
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

/**
 * Silently preloads & decodes critical images and webfonts before revealing the page on refresh.
 * Bounded by a safety timeout so slow/offline networks never stall the user.
 */
export async function preloadSiteAssets(timeoutMs = 1600): Promise<void> {
  const fontReady =
    typeof document !== "undefined" && document.fonts?.ready
      ? document.fonts.ready.then(() => undefined).catch(() => undefined)
      : Promise.resolve();

  const imagesReady = Promise.all(CRITICAL_IMAGES.map(preloadImage)).then(() => undefined);

  const timeout = new Promise<void>((resolve) => {
    window.setTimeout(resolve, timeoutMs);
  });

  await Promise.race([Promise.all([fontReady, imagesReady]), timeout]);

  // Let decoded bitmaps & font metrics settle into the frame before reveal
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });
}
