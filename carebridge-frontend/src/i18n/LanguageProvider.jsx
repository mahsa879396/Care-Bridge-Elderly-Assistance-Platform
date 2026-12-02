// LanguageProvider.jsx: keeps the chosen language and gives every page
// the function t() that returns a text in that language.
import { useEffect, useState } from "react";
import { LanguageContext, SITE_LANGUAGES } from "./LanguageContext";
import en from "./en";
import sv from "./sv";
import fi from "./fi";

// All texts, one dictionary per language.
const DICTIONARIES = { en, sv, fi };

// Read the language saved last time in the browser (localStorage).
// If nothing is saved, or it is not one of our three, use English.
function readSavedLanguage() {
  try {
    const saved = localStorage.getItem("language");
    return DICTIONARIES[saved] ? saved : "en";
  } catch {
    return "en";
  }
}

export default function LanguageProvider({ children }) {
  // useState = the memory of this component. When "language" changes,
  // React draws every page again, so all texts switch at once.
  const [language, setLanguageState] = useState(readSavedLanguage);

  // Change the language and remember it for the next visit.
  function setLanguage(code) {
    if (!DICTIONARIES[code]) return;
    setLanguageState(code);
    try {
      localStorage.setItem("language", code);
    } catch {
      // The browser may block storage (private mode). The site still works.
    }
  }

  // Tell the browser and screen readers which language the page is in:
  // <html lang="fi">. A screen reader then reads Finnish with a Finnish voice.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // t("login.title") -> "Kirjaudu sisään" when Finnish is chosen.
  // t("common.hello", { name: "Aino" }) fills {name} with "Aino".
  // If a text is missing in Swedish or Finnish, we show the English one,
  // and if it is missing everywhere we show the key, so nothing breaks.
  function t(key, values = {}) {
    let text = DICTIONARIES[language][key] ?? en[key] ?? key;
    for (const [name, value] of Object.entries(values)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
    return text;
  }

  // How dates are written: "Thu 20 Nov" in English, "to 20.11." in Finnish.
  const locale = SITE_LANGUAGES.find((l) => l.code === language).locale;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, locale }}>
      {children}
    </LanguageContext.Provider>
  );
}
