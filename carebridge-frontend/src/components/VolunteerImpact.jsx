// VolunteerImpact.jsx: the "Your social impact" card on the volunteer's page.
//
// Everything is calculated from real data: the volunteer's own requests from
// GET /api/requests/mine (the same route "My tasks" uses). No new model, no new
// route and no change to the backend. Each time the page opens, the numbers
// are loaded again, so a newly finished task is counted right away.
import { useEffect, useState } from "react";
import { getMyRequests } from "../services/api";
import { useLanguage } from "../i18n/LanguageContext";
import { calculateImpact } from "../impact";
import "./VolunteerImpact.css";

// A medal icon in the colour of the level
function MedalIcon({ level }) {
  return (
    <svg width="56" height="56" viewBox="0 0 24 24" aria-hidden="true"
      className={`vi-medal vi-medal--${level || "none"}`}>
      <path d="M8 2h3l1 5-3 1z" fill="currentColor" opacity="0.55" />
      <path d="M16 2h-3l-1 5 3 1z" fill="currentColor" opacity="0.55" />
      <circle cx="12" cy="15" r="7" fill="currentColor" />
      <circle cx="12" cy="15" r="4.6" fill="none" stroke="#ffffff" strokeWidth="1.4" />
    </svg>
  );
}

export default function VolunteerImpact() {
  const { t } = useLanguage();
  const [impact, setImpact] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyRequests()
      .then((requests) => setImpact(calculateImpact(requests)))
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p className="vi-error" role="alert">{error}</p>;
  if (!impact) return null; // still loading: show nothing, the page has its own "Loading…"

  const medalName = impact.current ? t(`impact.medal.${impact.current.key}`) : null;

  // The sentence under the progress bar
  let nextText;
  if (!impact.next) {
    nextText = t("impact.topLevel");
  } else {
    const nextName = t(`impact.medal.${impact.next.key}`);
    nextText =
      impact.remaining === 1
        ? t("impact.nextOne", { medal: nextName })
        : t("impact.nextMany", { count: impact.remaining, medal: nextName });
  }

  return (
    <section className="vi-card" aria-labelledby="impact-title">
      <div className="vi-top">
        <MedalIcon level={impact.current?.key} />
        <div>
          <h2 id="impact-title" className="vi-title">{t("impact.title")}</h2>
          <p className="vi-level">
            {medalName ? t("impact.yourLevel", { medal: medalName }) : t("impact.noMedal")}
          </p>
        </div>
      </div>

      {/* Three numbers */}
      <div className="vi-stats">
        <div className="vi-stat">
          <span className="vi-value">{impact.completedCount}</span>
          <span className="vi-label">{t("impact.completed")}</span>
        </div>
        <div className="vi-stat">
          <span className="vi-value">{impact.seniorsHelped}</span>
          <span className="vi-label">{t("impact.seniorsHelped")}</span>
        </div>
        <div className="vi-stat">
          <span className="vi-value">
            {impact.average === null ? "–" : `${impact.average.toFixed(1)} / 5`}
          </span>
          <span className="vi-label">
            {t("impact.averageRating")}
            {impact.ratingCount > 0 && ` (${impact.ratingCount})`}
          </span>
        </div>
      </div>

      {/* Progress to the next medal. role="progressbar" lets screen readers say the number. */}
      <div
        className="vi-bar"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={impact.progress}
        aria-label={t("impact.progressLabel")}
      >
        <div className="vi-bar-fill" style={{ width: `${impact.progress}%` }} />
      </div>
      <p className="vi-note">{nextText}</p>
    </section>
  );
}
