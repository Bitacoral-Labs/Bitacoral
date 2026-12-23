import { useEffect } from "react";

const revealSelector = ".rise-on-scroll, .grow-on-scroll";
const visibleFractionToReveal = 0.15;

export function useRevealOnScroll() {
  useEffect(function hideElementsBelowUntilVisible() {
    const elementsBelow = [...document.querySelectorAll(revealSelector)].filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight,
    );

    function reveal(element: Element) {
      element.removeAttribute("data-waiting");
    }

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target);
          visibilityObserver.unobserve(entry.target);
        }
      },
      { threshold: visibleFractionToReveal },
    );

    for (const element of elementsBelow) {
      element.setAttribute("data-waiting", "");
      visibilityObserver.observe(element);
    }

    return () => {
      visibilityObserver.disconnect();
      elementsBelow.forEach(reveal);
    };
  }, []);
}
