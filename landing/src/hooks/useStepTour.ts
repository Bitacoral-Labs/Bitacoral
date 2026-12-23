import { useEffect, useRef, useState } from "react";

const stepDurationInMilliseconds = 3_200;
const visibleFractionToStart = 0.2;

export function useStepTour(stepCount: number) {
  const tourRef = useRef<HTMLDivElement>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(function startWhenVisible() {
    const tourElement = tourRef.current;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!tourElement || prefersReducedMotion) return;

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsPlaying(true);
        visibilityObserver.disconnect();
      },
      { threshold: visibleFractionToStart },
    );

    visibilityObserver.observe(tourElement);
    return () => visibilityObserver.disconnect();
  }, []);

  useEffect(
    function advanceWhilePlaying() {
      if (!isPlaying) return;

      const nextStepIndex = (activeStepIndex + 1) % stepCount;
      const timer = setTimeout(
        () => setActiveStepIndex(nextStepIndex),
        stepDurationInMilliseconds,
      );

      return () => clearTimeout(timer);
    },
    [isPlaying, activeStepIndex, stepCount],
  );

  function togglePlaying() {
    setIsPlaying(!isPlaying);
  }

  return {
    tourRef,
    activeStepIndex,
    isPlaying,
    selectStep: setActiveStepIndex,
    togglePlaying,
  };
}
