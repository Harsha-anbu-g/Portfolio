import { useEffect, useState } from "react";

/* The section that covers the most screen below the menu bar. */
function sectionInView(sections, topOffset) {
  const viewportBottom = window.innerHeight;
  return sections.reduce(
    (best, section) => {
      const rect = section.getBoundingClientRect();
      const visible = Math.min(rect.bottom, viewportBottom) - Math.max(rect.top, topOffset);
      return visible > best.visible ? { id: section.id, visible } : best;
    },
    { id: "", visible: 0 }
  ).id;
}

/* Returns the id of the section in view and keeps it current while the page moves.
   Pass a constant list of ids: a new list starts the tracking again. */
export function useActiveSection(ids, topOffset) {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    let frame = 0;
    const update = () => {
      frame = 0;
      setActiveId(sectionInView(sections, topOffset));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ids, topOffset]);

  return activeId;
}
