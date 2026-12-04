// VolunteerFeed.jsx: the volunteer's main page (/volunteer).
// Shows open (Pending) help requests, best matches first, with filters,
// the volunteer's skills, and an "Accept" button on each request.
import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { getOpenRequests, acceptRequest, updateMySkills } from "../services/api";
import { useLanguage } from "../i18n/LanguageContext";
import VolunteerImpact from "../components/VolunteerImpact";
import SpeakButton from "../components/SpeakButton";
import "./VolunteerFeed.css";

// The kinds of help the server knows. The text shown is t("category.grocery") etc.
const CATEGORIES = ["grocery", "mobility", "companionship", "other"];
// "" means "no filter". City and language values are sent to the server as they are.
const CITIES = ["", "Lahti", "Helsinki", "Espoo", "Tampere"];
const LANGUAGES = ["", "Finnish", "Swedish", "English"];

// "2026-11-20T10:00:00Z" -> "Thu 20 Nov, 10:00", written in the chosen language.
function formatDate(isoDate, locale) {
  return new Date(isoDate).toLocaleString(locale, {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getSavedUser() {
  try {
    return JSON.parse(localStorage.getItem("user")) || {};
  } catch {
    return {};
  }
}

export default function VolunteerFeed() {
  const { t, locale } = useLanguage(); // texts and date format of the chosen language
  const token = localStorage.getItem("token");
  const user = getSavedUser();

  // Start with all requests: the server sorts them by how well they match
  // this volunteer (skills, city, languages), so the best ones come first.
  const [filters, setFilters] = useState({
    city: "",
    language: "",
    category: "",
    mySkills: false,
  });
  const [skills, setSkills] = useState(user.skills || []); // the kinds of help I give
  const [savingSkills, setSavingSkills] = useState(false);
  const [skillsMessage, setSkillsMessage] = useState("");
  const [reloadCount, setReloadCount] = useState(0); // +1 = load the list again
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [acceptingId, setAcceptingId] = useState(null); // which card is being accepted
  const [successMessage, setSuccessMessage] = useState("");

  // Load the list again every time a filter changes (or the skills were saved).
  useEffect(() => {
    if (!token) return;
    setLoading(true);
    setError("");
    getOpenRequests(filters)
      .then((data) => setRequests(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [token, filters, reloadCount]);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  function handleFilterChange(event) {
    setFilters({ ...filters, [event.target.name]: event.target.value });
  }

  // Add or remove a skill when its checkbox is clicked (saved with the button).
  function toggleSkill(skill) {
    setSkillsMessage("");
    setSkills(skills.includes(skill) ? skills.filter((s) => s !== skill) : [...skills, skill]);
  }

  // Save the skills on the server, keep the updated user, and reload the list.
  async function handleSaveSkills() {
    setSavingSkills(true);
    setError("");
    setSkillsMessage("");
    try {
      const updatedUser = await updateMySkills(skills);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setSkillsMessage(t("volunteer.skillsSaved"));
      setReloadCount(reloadCount + 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingSkills(false);
    }
  }

  // "Matches: your skills, your city" from the request's match flags.
  function matchReasons(match) {
    if (!match) return "";
    const reasons = [];
    if (match.skill) reasons.push(t("volunteer.reasonSkill"));
    if (match.city) reasons.push(t("volunteer.reasonCity"));
    if (match.language) reasons.push(t("volunteer.reasonLanguage"));
    return reasons.length ? t("volunteer.matchBecause", { reasons: reasons.join(", ") }) : "";
  }

  async function handleAccept(request) {
    setAcceptingId(request._id);
    setError("");
    setSuccessMessage("");
    try {
      await acceptRequest(request._id);
      // Remove the accepted request from the list: it is no longer open.
      setRequests(requests.filter((r) => r._id !== request._id));
      setSuccessMessage(
        t("volunteer.success", {
          category: t(`category.${request.category}`),
          name: request.senior?.firstName || t("volunteer.aSenior"),
        })
      );
    } catch (err) {
      setError(err.message); // e.g. "Request already accepted"
    } finally {
      setAcceptingId(null);
    }
  }

  return (
    <div className="vf-page">
      <div className="vf-heading">
        <h1 className="vf-title">{t("volunteer.title")}</h1>
        <Link to="/volunteer/tasks" className="vf-tasks-link">{t("volunteer.myTasksLink")}</Link>
      </div>

      {/* Medal, numbers and progress, calculated from the volunteer's own tasks */}
      <VolunteerImpact />

      <div className="vf-layout">
        {/* Filters on the left (on top on phones) */}
        <form className="vf-filters" aria-label={t("volunteer.filters")} onSubmit={(e) => e.preventDefault()}>
          <h2 className="vf-filters-title">{t("volunteer.filter")}</h2>

          <div className="vf-field">
            <label htmlFor="city">{t("common.city")}</label>
            <select id="city" name="city" value={filters.city} onChange={handleFilterChange} className="vf-input">
              {CITIES.map((c) => (
                <option key={c} value={c}>{c || t("volunteer.allCities")}</option>
              ))}
            </select>
          </div>

          <div className="vf-field">
            <label htmlFor="language">{t("common.language")}</label>
            <select id="language" name="language" value={filters.language} onChange={handleFilterChange} className="vf-input">
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>{l ? t(`langName.${l}`) : t("volunteer.allLanguages")}</option>
              ))}
            </select>
          </div>

          <div className="vf-field">
            <label htmlFor="category">{t("common.typeOfHelp")}</label>
            <select id="category" name="category" value={filters.category} onChange={handleFilterChange} className="vf-input">
              <option value="">{t("volunteer.allTypes")}</option>
              {CATEGORIES.map((value) => (
                <option key={value} value={value}>{t(`category.${value}`)}</option>
              ))}
            </select>
          </div>

          {/* Show only the kinds of help I chose as my skills */}
          <label className="vf-toggle">
            <input
              type="checkbox"
              checked={filters.mySkills}
              onChange={(e) => setFilters({ ...filters, mySkills: e.target.checked })}
            />
            {t("volunteer.onlyMySkills")}
          </label>

          {/* My skills: the kinds of help I give (used for matching) */}
          <fieldset className="vf-skills">
            <legend className="vf-filters-title">{t("volunteer.mySkills")}</legend>
            <p className="vf-skills-hint">{t("volunteer.mySkillsHint")}</p>
            {CATEGORIES.map((skill) => (
              <label key={skill} className="vf-toggle">
                <input type="checkbox" checked={skills.includes(skill)} onChange={() => toggleSkill(skill)} />
                {t(`category.${skill}`)}
              </label>
            ))}
            <button type="button" className="vf-save" onClick={handleSaveSkills} disabled={savingSkills}>
              {savingSkills ? t("common.pleaseWait") : t("volunteer.saveSkills")}
            </button>
            {skillsMessage && <p className="vf-skills-saved" role="status">{skillsMessage}</p>}
          </fieldset>
        </form>

        {/* The list of open requests */}
        <section className="vf-list" aria-label={t("volunteer.openRequests")} aria-live="polite">
          {successMessage && <p className="vf-success" role="status">{successMessage}</p>}
          {error && <p className="vf-error" role="alert">{error}</p>}
          {loading && <p className="vf-info">{t("common.loading")}</p>}
          {!loading && !error && requests.length === 0 && (
            <p className="vf-info">{t("volunteer.empty")}</p>
          )}

          <div className="vf-grid">
            {requests.map((request) => (
              <article
                key={request._id}
                className={`vf-card ${request.matchScore === 3 ? "vf-card--perfect" : ""}`}
              >
                {/* Match label: 3 points = perfect, 2 = good */}
                {request.matchScore >= 2 && (
                  <span className={`vf-match ${request.matchScore === 3 ? "vf-match--perfect" : ""}`}>
                    {request.matchScore === 3 ? t("volunteer.matchPerfect") : t("volunteer.matchGood")}
                  </span>
                )}
                <div className="speak-row">
                  <h3 className="vf-card-title">{t(`category.${request.category}`)}</h3>
                  <SpeakButton
                    text={`${t(`category.${request.category}`)}. ${formatDate(request.date, locale)}. ${request.description}`}
                  />
                </div>
                <p className="vf-card-meta">
                  {request.senior?.firstName || t("volunteer.senior")} · {request.city} ·{" "}
                  {t(`langName.${request.language}`)}
                </p>
                {matchReasons(request.match) && (
                  <p className="vf-card-reasons">{matchReasons(request.match)}</p>
                )}
                <p className="vf-card-text">
                  <b>{formatDate(request.date, locale)}</b>
                  <br />
                  {request.description}
                </p>
                <button
                  type="button"
                  className="vf-accept"
                  onClick={() => handleAccept(request)}
                  disabled={acceptingId === request._id}
                >
                  {acceptingId === request._id ? t("common.pleaseWait") : t("volunteer.accept")}
                </button>
              </article>
            ))}
          </div>

          <p className="vf-info">{t("volunteer.contactAfter")}</p>
        </section>
      </div>
    </div>
  );
}
