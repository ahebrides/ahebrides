import { useEffect, useRef } from "react";

/**
 * Progressive entrance animation for `.fade-in-section` elements.
 *
 * Content is visible by default (prerendered HTML, no JavaScript, failed
 * observers). After hydration, only sections that are still below the fold
 * are marked `fade-pending` and fade in as they enter the viewport. Sections
 * already on screen are never hidden, and reduced-motion visitors get no
 * animation at all.
 */
export const useFadeIn = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    const elements = Array.from(root.querySelectorAll<HTMLElement>(".fade-in-section"));
    elements.forEach((el) => {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight) return; // already seen: leave it visible
      el.classList.add("fade-pending");
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      elements.forEach((el) => el.classList.remove("fade-pending"));
    };
  }, []);

  return ref;
};
