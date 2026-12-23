// Runs before the first paint: the opening animation plays once per visit.
(function playOpeningOncePerVisit() {
  const page = document.documentElement;
  const storageKey = "hasSeenOpening";
  const skipEvents = ["pointerdown", "keydown", "wheel", "touchmove"];

  try {
    if (sessionStorage.getItem(storageKey)) return;
    sessionStorage.setItem(storageKey, "true");
  } catch {
    return; // Without storage we cannot know if it was already seen.
  }

  function finishOpening() {
    delete page.dataset.opening;
  }

  page.dataset.opening = "playing";
  skipEvents.forEach((eventName) =>
    addEventListener(eventName, finishOpening, { capture: true, once: true }),
  );
  addEventListener("animationend", (event) => {
    if (event.animationName === "opening-phone-rise") finishOpening();
  });
})();
