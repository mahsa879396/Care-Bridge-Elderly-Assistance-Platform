// AdminDashboard.jsx: the admin page (/admin).
// The admin sees numbers for the whole platform, verifies new volunteers once,
// and can see every help request. The admin never approves or changes requests.
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import {
  getAdminStats,
  getVolunteers,
  verifyVolunteer,
  rejectVolunteer,
  getAdminRequests,
} from "../services/api";
import { useLanguage } from "../i18n/LanguageContext";
import "./AdminDashboard.css";

// Category and status texts come from the language files:
// t("category.grocery"), t("status.Pending") ...
// The three volunteer tabs: "value" is sent to the server, "labelKey" is the text shown.
const STATUS_TABS = [
  { value: "pending", labelKey: "admin.tabPending" },
  { value: "verified", labelKey: "admin.tabVerified" },
  { value: "rejected", labelKey: "admin.tabRejected" },
];
const REQUEST_BADGES = {
  Pending: "ad-badge ad-badge--waiting",
  Accepted: "ad-badge ad-badge--accepted",
  Completed: "ad-badge ad-badge--done",
};

// "locale" comes from the language menu, so the date follows the chosen language.
function formatDate(isoDate, locale) {
  return new Date(isoDate).toLocaleString(locale, {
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

// "Mikko Virtanen" from a populated user, or "-" if missing.
function fullName(person) {
  return person ? `${person.firstName} ${person.lastName || ""}`.trim() : "-";
}

export default function AdminDashboard() {
  const { t, locale } = useLanguage(); // texts and date format of the chosen language
  const token = localStorage.getItem("token");
  const user = getSavedUser();

  const [stats, setStats] = useState(null);
  const [volunteerTab, setVolunteerTab] = useState("pending");
  const [volunteers, setVolunteers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  // Load the numbers and the latest requests once when the page opens.
  useEffect(() => {
    if (!token || user.role !== "admin") return;
    getAdminStats().then(setStats).catch((err) => setError(err.message));
    getAdminRequests().then(setRequests).catch((err) => setError(err.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  // Load the volunteer list again whenever the admin switches tab.
  useEffect(() => {
    if (!token || user.role !== "admin") return;
    getVolunteers(volunteerTab).then(setVolunteers).catch((err) => setError(err.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, volunteerTab]);

  // Only a logged-in admin may see this page.
  if (!token) return <Navigate to="/login" replace />;
  if (user.role !== "admin") return <Navigate to="/" replace />;

  // Verify or reject one volunteer, then remove them from the current tab.
  async function decide(volunteer, action) {
    setBusyId(volunteer._id);
    setError("");
    try {
      if (action === "verify") await verifyVolunteer(volunteer._id);
      else await rejectVolunteer(volunteer._id);
      setVolunteers(volunteers.filter((v) => v._id !== volunteer._id));
      // Refresh the numbers at the top
      getAdminStats().then(setStats).catch(() => {});
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  // The number cards at the top
  const statCards = stats
    ? [
        { label: t("admin.seniors"), value: stats.seniors },
        { label: t("admin.families"), value: stats.families },
        {
          label: t("admin.volunteers"),
          value: stats.volunteers,
          note: t("admin.waitingNote", { count: stats.pendingVolunteers }),
        },
        {
          label: t("admin.openRequests"),
          value: stats.openRequests,
          note: t("admin.requestsNote", { accepted: stats.acceptedRequests, done: stats.completedRequests }),
        },
      ]
    : [];

  return (
    <div className="ad-page">
      <div className="ad-heading">
        <h1 className="ad-title">{t("admin.title")}</h1>
        <span className="ad-tag">{t("admin.signedInAs", { name: fullName(user) })}</span>
      </div>

      {error && <p className="ad-error" role="alert">{error}</p>}

      {/* Numbers */}
      <section aria-label={t("admin.overview")} className="ad-stats">
        {stats === null && <p className="ad-info">{t("common.loading")}</p>}
        {statCards.map((card) => (
          <div key={card.label} className="ad-stat">
            <span className="ad-stat-label">{card.label}</span>
            <span className="ad-stat-value">{card.value}</span>
            {card.note && <span className="ad-stat-note">{card.note}</span>}
          </div>
        ))}
      </section>

      {/* Volunteer verification */}
      <section className="ad-section" aria-labelledby="vol-title">
        <h2 id="vol-title" className="ad-section-title">{t("admin.verificationTitle")}</h2>
        <p className="ad-info">{t("admin.verificationInfo")}</p>

        <div className="ad-tabs" role="group" aria-label={t("admin.verificationStatus")}>
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              className={`ad-tab ${volunteerTab === tab.value ? "ad-tab--active" : ""}`}
              aria-pressed={volunteerTab === tab.value}
              onClick={() => setVolunteerTab(tab.value)}
            >
              {t(tab.labelKey)}
            </button>
          ))}
        </div>

        <div className="ad-table-box">
          <table className="ad-table">
            <thead>
              <tr>
                <th scope="col">{t("admin.colName")}</th>
                <th scope="col">{t("admin.colContact")}</th>
                <th scope="col">{t("admin.colCity")}</th>
                <th scope="col">{t("admin.colLanguages")}</th>
                <th scope="col">{t("admin.colSignedUp")}</th>
                {volunteerTab === "pending" && <th scope="col">{t("admin.colActions")}</th>}
              </tr>
            </thead>
            <tbody>
              {volunteers.length === 0 && (
                <tr>
                  <td colSpan="6" className="ad-empty">{t("admin.noVolunteers")}</td>
                </tr>
              )}
              {volunteers.map((v) => (
                <tr key={v._id}>
                  <td><b>{fullName(v)}</b></td>
                  <td>{v.email}<br />{v.phone}</td>
                  <td>{v.city}</td>
                  <td>{(v.languages || []).map((l) => t(`langName.${l}`)).join(", ")}</td>
                  <td>{formatDate(v.createdAt, locale)}</td>
                  {volunteerTab === "pending" && (
                    <td>
                      <span className="ad-actions">
                        <button type="button" className="ad-btn" disabled={busyId === v._id}
                          onClick={() => decide(v, "verify")}>{t("admin.verify")}</button>
                        <button type="button" className="ad-btn ad-btn--danger" disabled={busyId === v._id}
                          onClick={() => decide(v, "reject")}>{t("admin.reject")}</button>
                      </span>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* All requests (read only) */}
      <section className="ad-section" aria-labelledby="req-title">
        <h2 id="req-title" className="ad-section-title">{t("admin.allRequests")}</h2>
        <div className="ad-table-box">
          <table className="ad-table">
            <thead>
              <tr>
                <th scope="col">{t("admin.colRequest")}</th>
                <th scope="col">{t("admin.colFor")}</th>
                <th scope="col">{t("admin.colPostedBy")}</th>
                <th scope="col">{t("admin.colWhen")}</th>
                <th scope="col">{t("admin.colStatus")}</th>
                <th scope="col">{t("admin.colVolunteer")}</th>
              </tr>
            </thead>
            <tbody>
              {requests.length === 0 && (
                <tr>
                  <td colSpan="6" className="ad-empty">{t("admin.noRequests")}</td>
                </tr>
              )}
              {requests.map((r) => (
                <tr key={r._id}>
                  <td><b>{t(`category.${r.category}`)}</b></td>
                  <td>{fullName(r.senior)}</td>
                  <td>{fullName(r.createdBy)}</td>
                  <td>{formatDate(r.date, locale)}</td>
                  <td><span className={REQUEST_BADGES[r.status]}>{t(`status.${r.status}`)}</span></td>
                  <td>{fullName(r.volunteer)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="ad-info">{t("admin.footerInfo")}</p>
      </section>
    </div>
  );
}
