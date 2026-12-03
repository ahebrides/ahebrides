import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Scroll behaviour for client-side navigation.
 *
 * - With a hash (/#contact, /portfolio#erased): jump straight to the target,
 *   waiting a few frames if it is not rendered or visible yet (for example
 *   while a portfolio filter is being reset). The offset below the fixed
 *   header comes from CSS (`scroll-padding-top` / `scroll-margin-top`).
 * - While images above the target load and shift the layout, keep the target
 *   aligned, but stop the moment the visitor scrolls, taps, clicks or uses
 *   the keyboard, and in any case after 1.5 seconds.
 * - Without a hash: new navigations start at the top; back/forward
 *   navigations are left to the browser's own scroll restoration.
 * - The jump is always instant, so reduced-motion preferences are respected
 *   and nothing animates the visitor across a long page.
 * - After an in-app navigation, keyboard and screen-reader focus moves to the
 *   destination (the target section, or <main> for a new page), so a choice
 *   made in the menu lands where the visitor sees it.
 */

const isRendered = (el: HTMLElement) => el.getClientRects().length > 0;

const focusWithoutScroll = (el: HTMLElement) => {
  if (!el.hasAttribute("tabindex") && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) {
    el.setAttribute("tabindex", "-1");
    el.style.outline = "none";
  }
  el.focus({ preventScroll: true });
};

let firstRender = true;

export const useScrollToHash = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    // The initial page load keeps the browser's own focus and scroll.
    const initial = firstRender;
    firstRender = false;

    if (!hash) {
      if (navigationType !== "POP") window.scrollTo(0, 0);
      if (!initial) {
        const main = document.getElementById("main");
        if (main) focusWithoutScroll(main);
      }
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    let cancelled = false;
    let frame = 0;
    let tries = 0;
    let observer: ResizeObserver | undefined;
    let stopTimer = 0;

    const stop = () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(stopTimer);
      observer?.disconnect();
      USER_EVENTS.forEach((type) => window.removeEventListener(type, stop));
    };

    const align = () => {
      const el = document.getElementById(id);
      if (el && isRendered(el)) el.scrollIntoView({ block: "start", behavior: "auto" });
    };

    const start = () => {
      if (cancelled) return;
      const el = document.getElementById(id);
      if (!el || !isRendered(el)) {
        // Target not on the page yet (or hidden by a filter that is resetting).
        if (tries++ < 60) frame = requestAnimationFrame(start);
        return;
      }
      align();
      if (!initial) focusWithoutScroll(el);
      // Re-align on layout shifts until the visitor takes over.
      if (typeof ResizeObserver !== "undefined") {
        observer = new ResizeObserver(() => !cancelled && align());
        observer.observe(document.body);
      }
      USER_EVENTS.forEach((type) => window.addEventListener(type, stop, { passive: true, once: true }));
      stopTimer = window.setTimeout(stop, 1500);
    };

    frame = requestAnimationFrame(start);
    return stop;
    // `key` re-runs the effect when the same hash is selected again.
  }, [pathname, hash, key, navigationType]);
};

const USER_EVENTS = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
