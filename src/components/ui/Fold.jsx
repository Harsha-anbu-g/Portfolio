import { useId, useRef, useState } from "react";

/* On phones, keeps a long text short: anything inside with the class "fold-extra" waits
   behind the button. Wider screens and print always show it all. */
export default function Fold({ moreLabel, subject, children }) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef(null);
  const bodyId = useId();

  const toggle = () => {
    setIsOpen(!isOpen);
    /* Folding shortens the page above the button, so bring the button back into view. */
    if (isOpen) requestAnimationFrame(() => buttonRef.current?.scrollIntoView({ block: "nearest" }));
  };

  return (
    <div className="fold" data-open={isOpen}>
      <div id={bodyId}>{children}</div>
      <button
        ref={buttonRef}
        type="button"
        className="fold-button text-link"
        aria-expanded={isOpen}
        aria-controls={bodyId}
        onClick={toggle}
      >
        {isOpen ? "Show less" : moreLabel}
        <span className="visually-hidden"> {subject}</span>
      </button>
    </div>
  );
}
