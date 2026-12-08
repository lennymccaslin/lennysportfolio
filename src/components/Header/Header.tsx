import { useEffect, useState } from "react";
import { profile } from "../../data/profile";
import { ContactLinks } from "../Contacts/Contacts";
import "./Header.css";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const mobile = window.matchMedia("(max-width: 640px)");
    const previousOverflow = document.documentElement.style.overflow;
    const updateScrollLock = () => {
      document.documentElement.style.overflow = mobile.matches
        ? "hidden"
        : previousOverflow;
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    updateScrollLock();
    mobile.addEventListener("change", updateScrollLock);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      mobile.removeEventListener("change", updateScrollLock);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <header className="header">
      <a
        className="header__brand"
        href="#home"
        onClick={() => setIsOpen(false)}
      >
        {profile.name}
      </a>
      <button
        className="header__menu-button"
        type="button"
        aria-expanded={isOpen}
        aria-controls="header-nav"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? (
          <span className="header__menu-close" aria-hidden="true" />
        ) : (
          <span className="header__menu-open" aria-hidden="true" />
        )}
      </button>
      <div
        className={`header__panel${isOpen ? " header__panel--open" : ""}`}
        id="header-nav"
      >
        <nav className="header__nav" aria-label="Main navigation">
          <a
            className="header__link"
            href="#home"
            onClick={() => setIsOpen(false)}
          >
            Home
          </a>
          <a
            className="header__link"
            href="#projects"
            onClick={() => setIsOpen(false)}
          >
            Projects
          </a>
          <a
            className="header__link"
            href="#skills"
            onClick={() => setIsOpen(false)}
          >
            Skills
          </a>
          <a
            className="header__link"
            href="#contact"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </a>
        </nav>
        <div className="header__contact">
          <ContactLinks />
        </div>
      </div>
    </header>
  );
}
