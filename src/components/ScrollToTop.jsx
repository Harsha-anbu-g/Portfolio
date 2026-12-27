import { useEffect, useState } from "react";
import Icon from "./ui/Icon";

/* Smaller movements than this are a resting finger, not a change of direction. */
const MIN_MOVE = 6;
const END_ZONE = 160;

/* Smooth or instant is decided by the page's own scroll-behavior, which follows the
   visitor's reduced-motion setting. */
const scrollToTop = () => {
  window.scrollTo({ top: 0 });
  /* The button goes away at the top, so the keyboard focus moves there with the page. */
  document.getElementById("main")?.focus({ preventScroll: true });
};

const isNearPageEnd = () =>
  window.scrollY + window.innerHeight > document.documentElement.scrollHeight - END_ZONE;

/* Appears when it is likely to be wanted, on the way back up or at the end of the page,
   and stays out of the way of anyone reading down. */
export default function ScrollToTop() {
  const [isShown, setIsShown] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const moved = window.scrollY - lastY;
      if (Math.abs(moved) < MIN_MOVE) return;
      lastY = window.scrollY;
      setIsShown(window.scrollY > window.innerHeight && (moved < 0 || isNearPageEnd()));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!isShown) return null;

  return (
    <button type="button" className="top-button" onClick={scrollToTop} aria-label="Back to top">
      <Icon name="arrowUp" size={20} />
    </button>
  );
}
