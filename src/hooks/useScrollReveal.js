import { useEffect, useRef } from "react";

export function useScrollReveal(enabled = false) {
  const ref = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;

    const grid = ref.current;
    if (!grid) return undefined;
    const cards = [...grid.children];

    if (!("IntersectionObserver" in window)) {
      cards.forEach((card) => card.classList.add("is-revealed"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -48px 0px" }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [enabled]);

  return {
    ref,
    className: enabled ? "scroll-reveal-grid" : "",
  };
}
