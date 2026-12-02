// NewRequest.jsx: the "Ask for help" form.
// /senior/new: a senior asks for themselves.
// /family/new?senior=<id>&name=<first name>: a family member asks for a relative.
import { useState } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { createRequest } from "../services/api";
import { useLanguage } from "../i18n/LanguageContext";
import SpeakButton from "../components/SpeakButton";
import "./NewRequest.css";

// The four kinds of help. "value" is what we send to the server (API contract).
// "labelKey" is the key of the text shown (see src/i18n/en.js).
// Each has a small inline SVG icon (no emoji: they look different on every device).
const CATEGORIES = [
  {
    value: "grocery",
    labelKey: "newRequest.catGrocery",
    icon: (
      <>
        <circle cx="9" cy="20" r="1" />
        <circle cx="18" cy="20" r="1" />
        <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6" />
      </>
    ),
  },
  {
    value: "mobility",
    labelKey: "newRequest.catMobility",
    icon: (
      <>
        <path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  },
  {
    value: "companionship",
    labelKey: "newRequest.catCompany",
    icon: <path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z" />,
  },
  {
    value: "other",
    labelKey: "newRequest.catOther",
    icon: (
      <>
        <circle cx="5" cy="12" r="1.5" />
        <circle cx="12" cy="12" r="1.5" />
        <circle cx="19" cy="12" r="1.5" />
      </>
    ),
  },
];
// Sent to the server in English; only the label on screen is translated.
const LANGUAGES = ["Finnish", "Swedish", "English"];
const MAX_DESCRIPTION = 500;

// Read the logged-in user that Login/Register saved in the browser.
function getSavedUser() {
  try {
    return JSON.parse(localStorage.getItem("user")) || {};
  } catch {
    return {};
  }
}

// Today's date as "2026-12-02" (the same format a date input gives us),
// using the user's own clock and time zone.
function todayString() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// Checks the form. Returns an object of error KEYS (see src/i18n/en.js),
// so the page can show each error in the chosen language. Empty object = all good.
function validate(form) {
  const errors = {};
  if (!form.description.trim()) errors.description = "newRequest.errDescription";
  if (form.description.length > MAX_DESCRIPTION) errors.description = "newRequest.errTooLong";
  if (!form.day) errors.day = "newRequest.errDay";
  if (!form.time) errors.time = "newRequest.errTime";
  // A day before today: the problem is the DAY, so the error goes under "Day".
  // Today, but a time that has already passed: the problem is the TIME,
  // so the error goes under "Time".
  if (form.day && form.day < todayString()) {
    errors.day = "newRequest.errPastDay";
  } else if (form.day && form.time && new Date(`${form.day}T${form.time}`) <= new Date()) {
    errors.time = "newRequest.errPastTime";
  }
  if (!form.city.trim()) errors.city = "newRequest.errCity";
  return errors;
}

export default function NewRequest() {
  const navigate = useNavigate();
  const { t } = useLanguage(); // texts in the chosen language
  const token = localStorage.getItem("token");
  const user = getSavedUser();

  // For family members: which senior is this request for? (from the address)
  const [searchParams] = useSearchParams();
  const isFamily = user.role === "family";
  const seniorId = searchParams.get("senior");
  const seniorName = searchParams.get("name");
  const homePath = isFamily ? "/family" : "/senior";

  // Start with the user's own language and city, so there is less to type.
  const [form, setForm] = useState({
    category: "grocery",
    description: "",
    day: "",
    time: "",
    language: (user.languages && user.languages[0]) || "Finnish",
    city: user.city || "Lahti",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  // Nobody logged in? Send them to the login page.
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  // A family member must choose a person first (from the family home page).
  if (isFamily && !seniorId) {
    return <Navigate to="/family" replace />;
  }

  // One function for all inputs: uses each input's "name".
  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");

    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setLoading(true);
    try {
      // Day + time -> one date the server understands (ISO format).
      const date = new Date(`${form.day}T${form.time}`).toISOString();
      await createRequest({
        category: form.category,
        description: form.description.trim(),
        language: form.language,
        city: form.city.trim(),
        date,
        // Only family members send seniorId; seniors ask for themselves.
        ...(isFamily ? { seniorId } : {}),
      });
      navigate(homePath); // back to the home page
    } catch (error) {
      setServerError(error.message);
    } finally {
      setLoading(false);
    }
  }

  // The page title, used on screen and by the read-aloud button
  const pageTitle = isFamily
    ? t("newRequest.titleFamily", { name: seniorName || t("newRequest.yourRelative") })
    : t("newRequest.titleSelf");

  // Props that connect an input to its error text (for screen readers too).
  function errorProps(name) {
    return {
      "aria-invalid": errors[name] ? "true" : "false",
      "aria-describedby": errors[name] ? `${name}-error` : undefined,
      className: `nr-input ${errors[name] ? "nr-input--error" : ""}`,
    };
  }
  function errorText(name) {
    return errors[name] ? (
      <span id={`${name}-error`} className="nr-error-text">
        {t(errors[name], { max: MAX_DESCRIPTION })}
      </span>
    ) : null;
  }

  return (
    <div className="nr-page">
      <Link to={homePath} className="nr-back">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" />
        </svg>
        {t("newRequest.back")}
      </Link>

      <form className="nr-card" onSubmit={handleSubmit} noValidate>
        {/* Title with a speaker button that reads the title and a short guide */}
        <div className="speak-row">
          <h1 className="nr-title">{pageTitle}</h1>
          <SpeakButton text={`${pageTitle} ${t("newRequest.guide")}`} />
        </div>

        {/* Category: real radio buttons shown as big tiles */}
        <fieldset className="nr-fieldset">
          <legend className="nr-visually-hidden">{t("common.typeOfHelp")}</legend>
          <div className="nr-categories">
            {CATEGORIES.map((cat) => (
              <label
                key={cat.value}
                className={`nr-category ${form.category === cat.value ? "nr-category--selected" : ""}`}
              >
                <input
                  type="radio"
                  name="category"
                  value={cat.value}
                  checked={form.category === cat.value}
                  onChange={handleChange}
                  className="nr-visually-hidden"
                />
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {cat.icon}
                </svg>
                {t(cat.labelKey)}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="nr-field">
          <label htmlFor="description">{t("newRequest.tellMore")}</label>
          <textarea
            id="description"
            name="description"
            rows="3"
            value={form.description}
            onChange={handleChange}
            placeholder={t("newRequest.placeholder")}
            {...errorProps("description")}
          />
          <span className="nr-hint">{form.description.length} / {MAX_DESCRIPTION}</span>
          {errorText("description")}
        </div>

        <div className="nr-grid">
          <div className="nr-field">
            <label htmlFor="day">{t("newRequest.day")}</label>
            <input id="day" name="day" type="date" value={form.day} onChange={handleChange} {...errorProps("day")} />
            {errorText("day")}
          </div>
          <div className="nr-field">
            <label htmlFor="time">{t("newRequest.time")}</label>
            <input id="time" name="time" type="time" value={form.time} onChange={handleChange} {...errorProps("time")} />
            {errorText("time")}
          </div>
          <div className="nr-field">
            <label htmlFor="language">{t("common.language")}</label>
            <select id="language" name="language" value={form.language} onChange={handleChange} className="nr-input">
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>{t(`langName.${lang}`)}</option>
              ))}
            </select>
          </div>
          <div className="nr-field">
            <label htmlFor="city">{t("common.city")}</label>
            <input id="city" name="city" value={form.city} onChange={handleChange} {...errorProps("city")} />
            {errorText("city")}
          </div>
        </div>

        {serverError && <div className="nr-server-error" role="alert">{serverError}</div>}

        <div className="nr-submit-row">
          <button type="submit" className="nr-submit" disabled={loading}>
            {loading ? t("common.pleaseWait") : t("newRequest.submit")}
          </button>
          <span className="nr-hint">{t("newRequest.hint")}</span>
        </div>
      </form>
    </div>
  );
}
