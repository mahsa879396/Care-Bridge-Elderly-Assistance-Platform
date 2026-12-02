// LanguageContext.js: the shared "language box" of the whole site.
//
// A React Context is a way to give one value to every component without
// passing it through props page by page. LanguageProvider (in
// LanguageProvider.jsx) fills the box; any page reads it with useLanguage().
import { createContext, useContext } from "react";

// The three languages a user can choose.
// "code" is what we save, "label" is shown in the menu (each in its own language),
// "locale" tells the browser how to write dates in that language.
export const SITE_LANGUAGES = [
  { code: "en", label: "English", locale: "en-GB" },
  { code: "sv", label: "Svenska", locale: "sv-FI" },
  { code: "fi", label: "Suomi", locale: "fi-FI" },
];

export const LanguageContext = createContext(null);

// Pages call this: const { t, locale } = useLanguage();
export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) {
    throw new Error("useLanguage must be used inside <LanguageProvider>");
  }
  return value;
}
