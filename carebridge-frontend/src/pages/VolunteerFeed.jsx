// VolunteerFeed.jsx: the volunteer's main page (/volunteer).
// Shows open (Pending) help requests near the volunteer, with filters,
// and an "Accept" button on each request.
import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { getOpenRequests, acceptRequest } from "../services/api";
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

  // Start the filters with the volunteer's own city and first language.
  const [filters, setFilters] = useState({
    city: user.city || "",
    language: (user.languages && user.languages[0]) || "",
    category: "",
  });
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [acceptingId, setAcceptingId] = useState(null); // which card is being accepted
  const [successMessage, setSuccessMessage] = useState("");

  // Load the list again every time a filter changes.
  useEffect(() => {
    if (!token) return;
    setLoading(true);
    setError("");
    getOpenRequests(filters)
      .then((data) => setRequests(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [token, filters]);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  function handleFilterChange(event) {
    setFilters({ ...filters, [event.target.name]: event.target.value });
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
              <article key={request._id} className="vf-card">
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
