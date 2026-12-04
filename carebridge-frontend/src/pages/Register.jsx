// Register.jsx: the "Create account" page (/register).
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { register, saveSession, homePathForRole } from "../services/api";
import { useLanguage } from "../i18n/LanguageContext";
import SpeakButton from "../components/SpeakButton";
import "./Auth.css";

// The three roles a person can choose. "value" is what we send to the server,
// "labelKey" is the key of the text shown (see src/i18n/en.js).
const ROLES = [
  { value: "senior", labelKey: "register.roleSenior" },
  { value: "family", labelKey: "register.roleFamily" },
  { value: "volunteer", labelKey: "register.roleVolunteer" },
];
const CITIES = ["Lahti", "Helsinki", "Espoo", "Tampere"];
// These values are sent to the server in English; only the label is translated.
const LANGUAGES = ["Finnish", "Swedish", "English"];
// Kinds of help a volunteer can offer (the same values as a request's category).
const SKILLS = ["grocery", "mobility", "companionship", "other"];

// Checks the form and returns an object like { email: "common.validEmail" }.
// The values are KEYS of texts, so the page can show them in the chosen language.
// An empty object means everything is fine.
function validate(form) {
  const errors = {};
  if (!form.firstName.trim()) errors.firstName = "register.enterFirstName";
  if (!form.lastName.trim()) errors.lastName = "register.enterLastName";
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "common.validEmail";
  if (!form.phone.trim()) errors.phone = "register.enterPhone";
  if (form.password.length < 8) errors.password = "register.passwordShort";
  if (form.languages.length === 0) errors.languages = "common.chooseLanguage";
  return errors;
}

export default function Register() {
  const navigate = useNavigate();
  const { t } = useLanguage(); // texts in the chosen language

  // If the address is /register?role=volunteer, start with that role selected.
  const [searchParams] = useSearchParams();
  const roleFromUrl = searchParams.get("role");
  const startRole = ROLES.some((r) => r.value === roleFromUrl) ? roleFromUrl : "senior";

  // useState = the component's memory. "form" holds everything typed so far.
  const [form, setForm] = useState({
    role: startRole,
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    city: "Lahti",
    languages: [],
    skills: [], // only used when the role is "volunteer"
  });
  const [errors, setErrors] = useState({}); // errors under each field
  const [serverError, setServerError] = useState(""); // error from the backend
  const [loading, setLoading] = useState(false); // true while waiting for the server

  // One function for all text inputs and selects: uses the input's "name".
  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  // Add or remove a language when its checkbox is clicked.
  function toggleLanguage(language) {
    const has = form.languages.includes(language);
    const languages = has
      ? form.languages.filter((l) => l !== language)
      : [...form.languages, language];
    setForm({ ...form, languages });
  }

  // Add or remove a skill (kind of help) when its checkbox is clicked.
  function toggleSkill(skill) {
    const has = form.skills.includes(skill);
    const skills = has ? form.skills.filter((s) => s !== skill) : [...form.skills, skill];
    setForm({ ...form, skills });
  }

  async function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    setServerError("");

    const foundErrors = validate(form);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return; // stop if something is wrong

    setLoading(true);
    try {
      // Skills are sent only for volunteers.
      const { skills, ...rest } = form;
      const data = form.role === "volunteer" ? { ...rest, skills } : rest;
      const result = await register(data); // { token, user }
      saveSession(result);
      navigate(homePathForRole(result.user.role));
    } catch (error) {
      setServerError(error.message); // e.g. "Email already registered"
    } finally {
      setLoading(false);
    }
  }

  // Small helper so every text field looks and behaves the same.
  // aria-describedby connects the error text to the input for screen readers.
  function textField(name, label, type = "text", hint = "") {
    const errorId = `${name}-error`;
    return (
      <div className="auth-field">
        <label htmlFor={name}>{label}</label>
        <input
          id={name}
          name={name}
          type={type}
          value={form[name]}
          onChange={handleChange}
          className={`auth-input ${errors[name] ? "auth-input--error" : ""}`}
          aria-invalid={errors[name] ? "true" : "false"}
          aria-describedby={errors[name] ? errorId : undefined}
        />
        {hint && <span className="auth-hint">{hint}</span>}
        {errors[name] && <span id={errorId} className="auth-error-text">{t(errors[name])}</span>}
      </div>
    );
  }

  return (
    <div className="auth-page">
      <aside className="auth-aside">
        <h2>{t("register.whoCanJoin")}</h2>
        <p><b>{t("register.seniorsBold")}</b> {t("register.seniorsText")}</p>
        <p><b>{t("register.familyBold")}</b> {t("register.familyText")}</p>
        <p><b>{t("register.volunteersBold")}</b> {t("register.volunteersText")}</p>
        <p>{t("register.phonePrivacy")}</p>
      </aside>

      <section className="auth-card">
        <div className="speak-row">
          <h1>{t("register.title")}</h1>
          <SpeakButton text={`${t("register.title")}. ${t("register.guide")}`} />
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {/* Role choice: real radio buttons inside big cards */}
          <fieldset className="auth-fieldset">
            <legend className="auth-legend">{t("register.iAm")}</legend>
            <div className="auth-roles">
              {ROLES.map((role) => (
                <label
                  key={role.value}
                  className={`auth-role ${form.role === role.value ? "auth-role--selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="role"
                    value={role.value}
                    checked={form.role === role.value}
                    onChange={handleChange}
                  />
                  {t(role.labelKey)}
                </label>
              ))}
            </div>
            <p className="auth-note">{t("register.volunteerNote")}</p>
          </fieldset>

          <div className="auth-grid">
            {textField("firstName", t("common.firstName"))}
            {textField("lastName", t("common.lastName"))}
            {textField("email", t("common.email"), "email")}
            {textField("phone", t("common.phone"), "tel")}
            {textField("password", t("common.password"), "password", t("register.passwordHint"))}

            <div className="auth-field">
              <label htmlFor="city">{t("common.city")}</label>
              <select id="city" name="city" value={form.city} onChange={handleChange} className="auth-input">
                {CITIES.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Languages: at least one must be checked */}
          <fieldset
            className="auth-fieldset"
            aria-describedby={errors.languages ? "languages-error" : undefined}
          >
            <legend className="auth-legend">{t("register.languagesISpeak")}</legend>
            <div className="auth-checks">
              {LANGUAGES.map((language) => (
                <label
                  key={language}
                  className={`auth-check ${form.languages.includes(language) ? "auth-check--selected" : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={form.languages.includes(language)}
                    onChange={() => toggleLanguage(language)}
                  />
                  {t(`langName.${language}`)}
                </label>
              ))}
            </div>
            {errors.languages && (
              <span id="languages-error" className="auth-error-text">{t(errors.languages)}</span>
            )}
          </fieldset>

          {/* Volunteers only: the kinds of help they can give (used for matching) */}
          {form.role === "volunteer" && (
            <fieldset className="auth-fieldset">
              <legend className="auth-legend">{t("register.skillsTitle")}</legend>
              <div className="auth-checks">
                {SKILLS.map((skill) => (
                  <label
                    key={skill}
                    className={`auth-check ${form.skills.includes(skill) ? "auth-check--selected" : ""}`}
                  >
                    <input
                      type="checkbox"
                      checked={form.skills.includes(skill)}
                      onChange={() => toggleSkill(skill)}
                    />
                    {t(`category.${skill}`)}
                  </label>
                ))}
              </div>
              <span className="auth-hint">{t("register.skillsHint")}</span>
            </fieldset>
          )}

          {/* Error from the server, e.g. "Email already registered" */}
          {serverError && <div className="auth-server-error" role="alert">{serverError}</div>}

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? t("common.pleaseWait") : t("register.submit")}
          </button>

          <p className="auth-link-row">
            {t("register.haveAccount")} <Link to="/login">{t("register.loginLink")}</Link>
          </p>
        </form>
      </section>
    </div>
  );
}
