// Login.jsx: the "Log in" page (/login). Only email and password:
// the server already knows the user's role, so we do not ask for it.
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login, saveSession, homePathForRole } from "../services/api";
import { useLanguage } from "../i18n/LanguageContext";
import SpeakButton from "../components/SpeakButton";
import "./Auth.css";

export default function Login() {
  const navigate = useNavigate();
  const { t } = useLanguage(); // texts in the chosen language
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");

    // Simple checks before we bother the server.
    // We save the KEY of the error text, so it is shown in the chosen language.
    const found = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) found.email = "common.validEmail";
    if (!password) found.password = "login.enterPassword";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setLoading(true);
    try {
      const result = await login(email, password); // { token, user }
      saveSession(result);
      navigate(homePathForRole(result.user.role));
    } catch (error) {
      setServerError(error.message); // e.g. "Invalid email or password"
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-card auth-card--narrow">
        <div className="speak-row">
          <h1>{t("login.title")}</h1>
          <SpeakButton text={`${t("login.title")}. ${t("login.guide")}`} />
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <label htmlFor="email">{t("common.email")}</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`auth-input ${errors.email ? "auth-input--error" : ""}`}
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && <span id="email-error" className="auth-error-text">{t(errors.email)}</span>}
          </div>

          <div className="auth-field">
            <label htmlFor="password">{t("common.password")}</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`auth-input ${errors.password ? "auth-input--error" : ""}`}
              aria-invalid={errors.password ? "true" : "false"}
              aria-describedby={errors.password ? "password-error" : undefined}
            />
            {errors.password && (
              <span id="password-error" className="auth-error-text">{t(errors.password)}</span>
            )}
            {/* No function yet: password reset is future work */}
            <span className="auth-text-link">{t("login.forgot")}</span>
          </div>

          {serverError && <div className="auth-server-error" role="alert">{serverError}</div>}

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? t("common.pleaseWait") : t("login.title")}
          </button>

          <p className="auth-link-row">
            {t("login.newHere")} <Link to="/register">{t("login.createLink")}</Link>
          </p>
        </form>
      </section>
    </div>
  );
}
