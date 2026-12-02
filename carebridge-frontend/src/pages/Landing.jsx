import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import SpeakButton from '../components/SpeakButton';
import './LandingMobile.css';
/*
  Landing page — the public home page of CareBridge.
  It has three main parts:
    1. Hero: badge + heading + intro text, and three large action cards
    2. "How it works": three numbered steps
    3. Footer: a short line about the project
*/

// ===== Inline SVG icons (no emoji, for accessibility and crispness) =====

// Single-person icon used on the "I need help" card
function PersonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
    </svg>
  );
}

// Two-people icon used on the "I help a family member" card
function PeopleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c0-3.5 3-5 6.5-5s6.5 1.5 6.5 5" />
      <circle cx="17" cy="9" r="3" />
      <path d="M15.5 14.5c2.8 0 5 1.3 5 4" />
    </svg>
  );
}

// Heart icon used on the "I want to volunteer" card
function HeartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 20s-7-4.5-9.5-9C1 8 3 4.5 6.5 4.5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3C21 4.5 23 8 21.5 11 19 15.5 12 20 12 20z" />
    </svg>
  );
}

// ===== The three hero action cards =====
// Each card is a big link that takes the user to the register page.
// titleKey/descKey are keys in the language files (src/i18n/en.js etc.).
const heroCards = [
  {
    to: '/register?role=senior',
    icon: <PersonIcon />,
    titleKey: 'landing.card1Title',
    descKey: 'landing.card1Desc',
  },
  {
    to: '/register?role=family',
    icon: <PeopleIcon />,
    titleKey: 'landing.card2Title',
    descKey: 'landing.card2Desc',
  },
  {
    to: '/register?role=volunteer',
    icon: <HeartIcon />,
    titleKey: 'landing.card3Title',
    descKey: 'landing.card3Desc',
  },
];

// ===== The three "How it works" steps =====
const steps = [
  {
    number: 1,
    titleKey: 'landing.step1Title',
    descKey: 'landing.step1Desc',
  },
  {
    number: 2,
    titleKey: 'landing.step2Title',
    descKey: 'landing.step2Desc',
  },
  {
    number: 3,
    titleKey: 'landing.step3Title',
    descKey: 'landing.step3Desc',
  },
];

function Landing() {
  // t(key) gives the text in the language chosen in the header menu
  const { t } = useLanguage();

  return (
    <>
      {/* ===== Hero section ===== */}
      <section className="page hero">
        {/* Left column: badge, heading, intro text */}
        <div className="hero__text">
          <span className="badge">{t('landing.badge')}</span>
          <h1 className="hero__heading">{t('landing.title')}</h1>
          <p className="hero__intro">{t('landing.intro')}</p>
          {/* Read the heading and intro aloud */}
          <SpeakButton text={`${t('landing.title')}. ${t('landing.intro')}`} />
        </div>

        {/* Right column: three large clickable cards */}
        <div className="hero__cards">
          {heroCards.map((card) => (
            <Link key={card.to} to={card.to} className="card-link">
              <span className="card-link__icon">{card.icon}</span>
              <span className="card-link__body">
                <span className="card-link__title">{t(card.titleKey)}</span>
                <span className="card-link__desc">{t(card.descKey)}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== How it works ===== */}
      <section id="how-it-works" className="page how-it-works">
        <div className="speak-row">
          <h2 className="how-it-works__heading">{t('landing.howHeading')}</h2>
          {/* Read all three steps aloud */}
          <SpeakButton
            text={steps
              .map((step) => `${step.number}. ${t(step.titleKey)}. ${t(step.descKey)}`)
              .join(' ')}
          />
        </div>
        <div className="steps">
          {steps.map((step) => (
            <article key={step.number} className="step">
              <span className="step__number">{step.number}</span>
              <h3 className="step__title">{t(step.titleKey)}</h3>
              <p className="step__desc">{t(step.descKey)}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="site-footer">
        <div className="page" style={{ padding: '0' }}>
          {t('landing.footer')}
        </div>
      </footer>
    </>
  );
}

export default Landing;
