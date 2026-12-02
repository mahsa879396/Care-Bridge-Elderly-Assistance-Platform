// SeniorHome.jsx: the senior's home page (/senior).
// Shows a big "Ask for help" button and the list of the senior's own requests.
// The senior can cancel a waiting request, mark accepted help as done,
// and rate the volunteer afterwards.
import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { getMyRequests, cancelRequest, completeRequest, rateRequest } from "../services/api";
import { useLanguage } from "../i18n/LanguageContext";
import SpeakButton from "../components/SpeakButton";
import "./SeniorHome.css";

// The category text comes from the language files: t("category.grocery") etc.
// The badge text too: t("status.Pending") etc. Here we only keep the colors.
const STATUS_BADGES = {
  Pending: "sh-badge sh-badge--waiting",
  Accepted: "sh-badge sh-badge--accepted",
  Completed: "sh-badge sh-badge--done",
};

// "2026-11-20T10:00:00Z" -> "Thu 20 Nov, 10:00" (English) or "to 20. marrask. 10.00" (Finnish).
// "locale" comes from the language menu, so the date follows the chosen language.
function formatDate(isoDate, locale) {
  return new Date(isoDate).toLocaleString(locale, {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Read the logged-in user that Login/Register saved in the browser.
function getSavedUser() {
  try {
    return JSON.parse(localStorage.getItem("user")) || null;
  } catch {
    return null;
  }
}

// A small star icon. "filled" decides the look.
function Star({ filled }) {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"
      fill={filled ? "#B45309" : "none"} stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
    </svg>
  );
}

export default function SeniorHome() {
  const { t, locale } = useLanguage(); // texts and date format of the chosen language
  const token = localStorage.getItem("token");
  const user = getSavedUser();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null); // which card is waiting for the server

  // The rating form: only one open at a time.
  const [ratingFor, setRatingFor] = useState(null); // request id, or null when closed
  const [stars, setStars] = useState(0);
  const [review, setReview] = useState("");

  // useEffect runs once when the page opens: load the requests.
  useEffect(() => {
    if (!token) return;
    getMyRequests()
      .then((data) => setRequests(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [token]);

  // Nobody logged in? Send them to the login page.
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Replace one request in the list with changed fields.
  function updateRequest(id, changes) {
    setRequests((list) => list.map((r) => (r._id === id ? { ...r, ...changes } : r)));
  }

  // Runs a server action for one card, showing "Please wait…" meanwhile.
  async function runAction(id, action) {
    setBusyId(id);
    setError("");
    try {
      await action();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  function handleCancel(request) {
    // Ask first: cancelling cannot be undone.
    if (!window.confirm(t("senior.confirmCancel"))) return;
    runAction(request._id, async () => {
      await cancelRequest(request._id);
      setRequests((list) => list.filter((r) => r._id !== request._id));
    });
  }

  function handleDone(request) {
    runAction(request._id, async () => {
      await completeRequest(request._id);
      updateRequest(request._id, { status: "Completed" });
    });
  }

  function openRating(request) {
    setRatingFor(request._id);
    setStars(0);
    setReview("");
  }

  function handleRate(request) {
    if (stars < 1) {
      setError(t("senior.chooseStars"));
      return;
    }
    runAction(request._id, async () => {
      await rateRequest(request._id, stars, review.trim());
      updateRequest(request._id, { rating: stars, review: review.trim() });
      setRatingFor(null);
    });
  }

  return (
    <div className="sh-page">
      {/* Left column: greeting and the big button */}
      <div className="sh-side">
        <h1 className="sh-hello">{t("common.hello", { name: user?.firstName || t("common.there") })}</h1>

        <Link to="/senior/new" className="sh-ask">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span className="sh-ask-title">{t("senior.askHelp")}</span>
          <span className="sh-ask-text">{t("senior.askText")}</span>
        </Link>
      </div>

      {/* Right column: the list of requests */}
      <section className="sh-list" aria-labelledby="my-requests-title">
        <h2 id="my-requests-title" className="sh-list-title">{t("senior.myRequests")}</h2>

        {loading && <p className="sh-info">{t("common.loading")}</p>}
        {error && <p className="sh-error" role="alert">{error}</p>}
        {!loading && requests.length === 0 && (
          <p className="sh-info">{t("senior.empty")}</p>
        )}

        {requests.map((request) => {
          const badgeClass = STATUS_BADGES[request.status] || STATUS_BADGES.Pending;
          const volunteerName = request.volunteer?.firstName;
          const busy = busyId === request._id;

          return (
            <article key={request._id} className="sh-card">
              <div className="sh-card-row">
                <div className="sh-card-text">
                  <div className="speak-row">
                    <h3 className="sh-card-title">
                      {t(`category.${request.category}`)}
                    </h3>
                    <SpeakButton
                      text={`${t(`category.${request.category}`)}. ${t(`status.${request.status}`)}. ${formatDate(request.date, locale)}. ${request.description}`}
                    />
                  </div>
                  <p className="sh-card-meta">
                    {formatDate(request.date, locale)} · {request.description}
                  </p>

                  {request.status === "Accepted" && request.volunteer && (
                    <p className="sh-card-helper">
                      {t("senior.willHelp", { name: `${request.volunteer.firstName} ${request.volunteer.lastName}` })} ·{" "}
                      <a href={`tel:${request.volunteer.phone}`}>{request.volunteer.phone}</a>
                    </p>
                  )}
                  {request.status === "Pending" && (
                    <p className="sh-card-meta">{t("common.noVolunteerYet")}</p>
                  )}
                  {request.status === "Completed" && request.rating != null && (
                    <p className="sh-card-meta">
                      {t("common.youRated", { name: volunteerName || t("common.theVolunteer"), rating: request.rating })}
                      {request.review ? ` · "${request.review}"` : ""}
                    </p>
                  )}
                </div>

                <div className="sh-card-actions">
                  <span className={badgeClass}>{t(`status.${request.status}`)}</span>

                  {request.status === "Pending" && (
                    <button type="button" className="sh-btn sh-btn--outline" disabled={busy}
                      onClick={() => handleCancel(request)}>
                      {busy ? t("common.pleaseWait") : t("common.cancel")}
                    </button>
                  )}
                  {request.status === "Accepted" && (
                    <button type="button" className="sh-btn" disabled={busy}
                      onClick={() => handleDone(request)}>
                      {busy ? t("common.pleaseWait") : t("common.helpDone")}
                    </button>
                  )}
                  {request.status === "Completed" && request.rating == null && ratingFor !== request._id && (
                    <button type="button" className="sh-btn" onClick={() => openRating(request)}>
                      {t("senior.rate", { name: volunteerName || t("senior.volunteer") })}
                    </button>
                  )}
                </div>
              </div>

              {/* Rating form: opens under the card */}
              {ratingFor === request._id && (
                <div className="sh-rate">
                  <fieldset className="sh-rate-stars">
                    <legend className="sh-rate-legend">{t("common.howWasHelp", { name: volunteerName || t("common.theVolunteer") })}</legend>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        className="sh-star"
                        aria-label={n === 1 ? t("common.oneStar") : t("common.manyStars", { count: n })}
                        aria-pressed={stars === n}
                        onClick={() => setStars(n)}
                      >
                        <Star filled={n <= stars} />
                      </button>
                    ))}
                  </fieldset>

                  <label htmlFor={`review-${request._id}`} className="sh-rate-label">
                    {t("common.fewWords")}
                  </label>
                  <textarea
                    id={`review-${request._id}`}
                    className="sh-rate-text"
                    rows="2"
                    maxLength={300}
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                  />

                  <div className="sh-rate-buttons">
                    <button type="button" className="sh-btn" disabled={busy} onClick={() => handleRate(request)}>
                      {busy ? t("common.pleaseWait") : t("common.sendRating")}
                    </button>
                    <button type="button" className="sh-btn sh-btn--outline" onClick={() => setRatingFor(null)}>
                      {t("senior.notNow")}
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </section>
    </div>
  );
}
