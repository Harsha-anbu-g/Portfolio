export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Plays a one-time drawing effect when an element first comes into view.
   The element carries data-draw="ready" only while it waits below the fold, so if
   scripts, motion or observers are off it simply stays drawn. Returns a cleanup. */
export function drawOnFirstView(element, visibleShare = 0.35) {
  const isBelowTheFold = element.getBoundingClientRect().top > window.innerHeight;
  if (prefersReducedMotion() || !isBelowTheFold) return () => {};

  element.dataset.draw = "ready";
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.draw = "done";
      observer.disconnect();
    },
    { threshold: visibleShare }
  );
  observer.observe(element);

  return () => {
    observer.disconnect();
    delete element.dataset.draw;
  };
}
