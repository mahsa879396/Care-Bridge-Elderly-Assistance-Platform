// AccessibilityMenu.jsx: the "Accessibility" button in the header.
// It opens a small panel with two switches that work independently:
//   - Large text: makes the whole page (text, buttons, icons) bigger
//   - High contrast: makes grey text black and borders darker
// The choice is saved in the browser (localStorage), so it stays after a
// refresh or the next visit. The actual look is in AccessibilityMenu.css.
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { readAccessibility, applyAccessibility, saveAccessibility } from "../accessibility";
import "./AccessibilityMenu.css";

export default function AccessibilityMenu() {
  const { t } = useLanguage();
  const [settings, setSettings] = useState(readAccessibility);
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null); // the button + panel, to detect clicks outside

  // Every time a setting changes: change the look and save it.
  useEffect(() => {
    applyAccessibility(settings);
    saveAccessibility(settings);
  }, [settings]);

  // Close the panel with the Escape key or a click outside it.
  useEffect(() => {
    if (!open) return;
    function onKey(event) {
      if (event.key === "Escape") setOpen(false);
    }
    function onClick(event) {
      if (boxRef.current && !boxRef.current.contains(event.target)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  function toggle(name) {
    setSettings((current) => ({ ...current, [name]: !current[name] }));
  }

  return (
    <div className="a11y" ref={boxRef}>
      <button
        type="button"
        className="a11y__button"
        aria-expanded={open}
        aria-controls="a11y-panel"
        aria-label={t("a11y.title")}
        title={t("a11y.title")}
        onClick={() => setOpen(!open)}
      >
        {/* The common accessibility symbol: a person with open arms */}
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="4.5" r="1.8" />
          <path d="M5 8.5l7 1.5 7-1.5" />
          <path d="M12 10v5" />
          <path d="M9 21l3-6 3 6" />
        </svg>
      </button>

      {open && (
        <div id="a11y-panel" className="a11y__panel" role="group" aria-label={t("a11y.title")}>
          <p className="a11y__title">{t("a11y.title")}</p>

          {/* Real checkboxes, shown as switches: work with keyboard and screen readers */}
          <label className="a11y__option">
            <input
              type="checkbox"
              checked={settings.largeText}
              onChange={() => toggle("largeText")}
            />
            <span className="a11y__switch" aria-hidden="true" />
            <span>
              <b>{t("a11y.largeText")}</b>
              <span className="a11y__hint">{t("a11y.largeTextHint")}</span>
            </span>
          </label>

          <label className="a11y__option">
            <input
              type="checkbox"
              checked={settings.highContrast}
              onChange={() => toggle("highContrast")}
            />
            <span className="a11y__switch" aria-hidden="true" />
            <span>
              <b>{t("a11y.highContrast")}</b>
              <span className="a11y__hint">{t("a11y.highContrastHint")}</span>
            </span>
          </label>
        </div>
      )}
    </div>
  );
}
