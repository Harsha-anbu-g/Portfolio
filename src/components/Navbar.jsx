import { useCallback, useEffect, useRef, useState } from "react";
import profile from "../data/profile";
import { useActiveSection } from "../lib/useActiveSection";
import Icon from "./ui/Icon";

const NAV_HEIGHT = 68;
const CONTACT_HREF = "#contact";
const MENU_ID = "site-menu";
/* From this width the links stand in the bar (see nav.css). */
const LAPTOP_BAR = "(min-width: 64em)";

const pageLinks = profile.navLinks.filter((link) => link.href !== CONTACT_HREF);
const contactLink = profile.navLinks.find((link) => link.href === CONTACT_HREF);

/* Jakob: one-page sites mark the section in view. The hero is tracked so no link
   lights up at the top, and the featured block counts as part of Projects. */
const TRACKED_IDS = ["home", "featured", ...profile.navLinks.map((link) => link.href.slice(1))];
const LINK_FOR_SECTION = { featured: "projects" };

const DeepWorkLink = () => (
  <a href={profile.deepWorkLink.href} className="nav-pill nav-pill-quiet">
    <Icon name="lock" size={14} />
    {profile.deepWorkLink.label}
  </a>
);

/* Marks the link whose section is in view. */
const currentProps = (href, activeId) => (activeId === href.slice(1) ? { "aria-current": "true" } : {});

const LaptopLinks = ({ activeId }) => (
  <ul className="nav-links">
    {pageLinks.map((link) => (
      <li key={link.href}>
        <a href={link.href} className="nav-link" {...currentProps(link.href, activeId)}>
          {link.label}
        </a>
      </li>
    ))}
    <li className="nav-actions">
      <DeepWorkLink />
      <a href={contactLink.href} className="nav-pill nav-pill-main" {...currentProps(contactLink.href, activeId)}>
        {contactLink.label}
      </a>
    </li>
  </ul>
);

const PhoneMenu = ({ isOpen, activeId, onLinkClick }) => (
  <div id={MENU_ID} className="nav-menu" hidden={!isOpen}>
    <ul className="wrap">
      {profile.navLinks.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            className="nav-menu-link"
            onClick={onLinkClick}
            {...currentProps(link.href, activeId)}
          >
            {link.label}
          </a>
        </li>
      ))}
      <li className="nav-menu-last">
        <DeepWorkLink />
      </li>
    </ul>
  </div>
);

/* Closes the phone menu on Escape, when a press or the focus lands outside it, and when
   the window grows wide enough for the full bar. */
function useMenuDismiss(isOpen, navRef, close) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") close({ returnFocus: true });
    };
    const onOutside = (event) => {
      if (!navRef.current?.contains(event.target)) close({ returnFocus: false });
    };
    const onWiden = () => close({ returnFocus: false });
    const laptopBar = window.matchMedia(LAPTOP_BAR);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    laptopBar.addEventListener("change", onWiden);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      laptopBar.removeEventListener("change", onWiden);
    };
  }, [isOpen, navRef, close]);
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);
  const toggleRef = useRef(null);
  const sectionId = useActiveSection(TRACKED_IDS, NAV_HEIGHT);
  const activeId = LINK_FOR_SECTION[sectionId] ?? sectionId;

  const closeMenu = useCallback(({ returnFocus }) => {
    setIsOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);
  useMenuDismiss(isOpen, navRef, closeMenu);

  const onLinkClick = () => closeMenu({ returnFocus: false });

  return (
    <nav ref={navRef} className="nav on-dark" aria-label="Main">
      <div className="wrap nav-bar">
        <a href="#home" className="nav-logo" onClick={onLinkClick}>
          Harsha<span aria-hidden="true">.</span>
        </a>

        <LaptopLinks activeId={activeId} />

        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={isOpen}
          aria-controls={MENU_ID}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span />
          <span />
        </button>
      </div>

      <PhoneMenu isOpen={isOpen} activeId={activeId} onLinkClick={onLinkClick} />
    </nav>
  );
}
