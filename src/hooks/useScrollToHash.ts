import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * After client-side navigation, scroll to the element named by the URL hash
 * (e.g. /#contact, /portfolio#osaka-six), or to the top when there is none.
 * Full page loads already get native anchor scrolling from the prerendered HTML.
 */
export const useScrollToHash = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    const jump = () => document.getElementById(id)?.scrollIntoView({ block: "start" });
    // Jump once the target has rendered, then again after images above it
    // have had a moment to load and shift the layout.
    const frame = requestAnimationFrame(jump);
    const settle = window.setTimeout(jump, 450);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
    };
  }, [pathname, hash]);
};
