// SpeakButton.jsx: a small speaker button that reads a text aloud.
//
// It uses the browser's own speech feature (Web Speech API, speechSynthesis),
// so there is no outside service, no cost and no change to the database.
// Press once to start reading, press again to stop.
// The voice follows the language chosen in the header menu.
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import "./SpeakButton.css";

// Which voice language to ask the browser for, per site language.
const VOICE_LANGUAGES = { en: "en-GB", sv: "sv-SE", fi: "fi-FI" };

// The text being read right now on the whole page (only one at a time).
let activeUtterance = null;

// Does this browser have the speech feature at all?
function speechSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export default function SpeakButton({ text }) {
  const { t, language } = useLanguage();
  const [speaking, setSpeaking] = useState(false);
  const [notSupported, setNotSupported] = useState(false);
  const utteranceRef = useRef(null); // the text this button is reading now

  // If the user leaves the page while THIS button is reading, stop the voice.
  useEffect(() => {
    return () => {
      if (activeUtterance && activeUtterance === utteranceRef.current && speechSupported()) {
        window.speechSynthesis.cancel();
        activeUtterance = null;
      }
    };
  }, []);

  function handleClick() {
    // Old browser without speech: show a short message instead.
    if (!speechSupported()) {
      setNotSupported(true);
      return;
    }

    const synth = window.speechSynthesis;

    // Already reading this text? Then this click means "stop".
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }

    // Stop any other button that is reading, so only one voice speaks at a time.
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = VOICE_LANGUAGES[language] || "en-GB";
    utterance.rate = 0.9; // a little slower than normal, easier to follow

    // When reading ends (or is stopped), show the speaker icon again.
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    utteranceRef.current = utterance;
    activeUtterance = utterance;
    setSpeaking(true);
    synth.speak(utterance);
  }

  return (
    <span className="speak">
      <button
        type="button"
        className={`speak__btn ${speaking ? "speak__btn--on" : ""}`}
        onClick={handleClick}
        aria-pressed={speaking}
        aria-label={speaking ? t("speak.stop") : t("speak.read")}
        title={speaking ? t("speak.stop") : t("speak.read")}
      >
        {speaking ? (
          // Stop icon (a square)
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />
          </svg>
        ) : (
          // Speaker icon
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 5L6 9H3v6h3l5 4V5z" />
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M18.5 5.5a9 9 0 0 1 0 13" />
          </svg>
        )}
      </button>
      {notSupported && (
        <span className="speak__note" role="status">{t("speak.notSupported")}</span>
      )}
    </span>
  );
}
