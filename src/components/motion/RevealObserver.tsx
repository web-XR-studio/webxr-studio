"use client";

import { useEffect } from "react";

/**
 * Plays the scroll reveals (see "Motion" in globals.css).
 *
 * Every reveal area (`data-reveal`) gets `data-shown` once its top passes
 * about 72% of the viewport height — or straight away if it is already
 * above the viewport (a jump to an anchor) — and the CSS then brings its
 * contents in. Once shown, an area stays shown. Areas added later (a
 * client-side page change) are picked up as they enter the DOM.
 *
 * The attribute is written outside React's props, so a re-render of the
 * section keeps it. Renders nothing.
 */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting || e.boundingClientRect.top < 0) show(e.target);
        }
      },
      { rootMargin: "0px 0px -28% 0px" },
    );
    function show(el: Element) {
      el.setAttribute("data-shown", "");
      io.unobserve(el);
    }
    const pending = () =>
      document.querySelectorAll("[data-reveal]:not([data-shown])");

    let frame = 0;
    const scan = () => {
      frame = 0;
      pending().forEach((el) => io.observe(el));
    };
    const queueScan = () => {
      if (!frame) frame = requestAnimationFrame(scan);
    };

    // The last areas of a page may never reach the 72% line. Once the page
    // is scrolled to the bottom (or fits the screen), show whatever is left.
    const atBottom = () => {
      const end = document.documentElement.scrollHeight - 4;
      if (window.innerHeight + window.scrollY >= end) pending().forEach(show);
    };

    // Start once the browser is idle: parts of the page (Suspense
    // boundaries) can still be hydrating after this effect runs, and an
    // attribute written onto them first would trip React's hydration check.
    const mo = new MutationObserver(queueScan);
    const start = () => {
      scan();
      atBottom();
      mo.observe(document.body, { childList: true, subtree: true });
      window.addEventListener("scroll", atBottom, { passive: true });
    };
    const idle = "requestIdleCallback" in window;
    const handle = idle
      ? window.requestIdleCallback(start, { timeout: 1000 })
      : window.setTimeout(start, 200);
    return () => {
      if (idle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      cancelAnimationFrame(frame);
      mo.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", atBottom);
    };
  }, []);

  return null;
}
