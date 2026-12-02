// LanguageSelect.jsx: the language menu in the header (English / Svenska / Suomi).
// It is a real <select>, so it works with the keyboard and screen readers.
import { useLanguage, SITE_LANGUAGES } from "../i18n/LanguageContext";

export default function LanguageSelect() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <label className="lang-select">
      {/* The word "Language" is hidden on screen but read by screen readers */}
      <span className="visually-hidden">{t("header.language")}</span>
      {/* A small globe icon so the menu is easy to recognise in any language */}
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" />
      </svg>
      <select
        className="lang-select__input"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        {SITE_LANGUAGES.map((lang) => (
          // lang={...} lets a screen reader say "Suomi" with a Finnish voice
          <option key={lang.code} value={lang.code} lang={lang.code}>
            {lang.label}
          </option>
        ))}
      </select>
    </label>
  );
}
