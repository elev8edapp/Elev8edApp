import React, { useCallback, useEffect, useState } from 'react';
import Reveal from './components/Reveal';
import WaitlistForm from './components/WaitlistForm';
import JourneyPath from './components/JourneyPath';
import { readStoredSignup } from './lib/waitlist';

const BASE = import.meta.env.BASE_URL;
const IMG = `${BASE}img/`;
const LOGO_SRC = `${BASE}favicon.png`;
const CLOSE_EMAIL_ID = 'waitlist-email';

/* ElevatedIcon's lines for the four Armour pieces, on a 0–100 grid. */
const ICON = {
  helm: 'M26 88L26 40Q26 13 50 12Q74 13 74 40L74 88ZM34 46L66 46M50 46L50 74',
  chest: 'M38 16L18 24L12 46L28 50L30 78Q50 94 70 78L72 50L88 46L82 24L62 16Q50 30 38 16ZM50 23L50 86',
  legs: 'M26 14L74 14L78 86L56 86L50 38L44 86L22 86ZM25.4 24L74.6 24M23.7 56L47.8 56M52.2 56L76.3 56',
  boots: 'M24 12L52 12L52 54Q80 56 86 70L86 86L18 86L20 60ZM23.2 22L52 22M18 78L86 78'
};

/* The Kit's Identity list, as the Hi-Fi shows it. */
const ATTRIBUTES = [
  { icon: 'helm', name: 'Focus', piece: 'Helmet', marks: 5 },
  { icon: 'chest', name: 'Strength', piece: 'Chestplate', marks: 3 },
  { icon: 'legs', name: 'Discipline', piece: 'Legs', marks: 8 },
  { icon: 'boots', name: 'Resilience', piece: 'Boots', marks: 0 }
];

const SECTIONS = [
  {
    title: 'Goals end. The Armour stays.',
    lede: 'Hit it or miss it. Your marks come with you.',
    screen: '02-focus.jpg',
    alt: 'Focus: 25 marks, the Helmet on Plate 3',
    tilt: -3,
    flip: true,
    phase: 'done'
  },
  {
    title: 'Systems over willpower.',
    lede: 'Each habit gets an if-then, and you set up your space the night before.',
    screen: '03-environment.jpg',
    alt: "The Arena at night: tomorrow's environment setup",
    tilt: 3,
    phase: 'done'
  },
  {
    title: 'Keep what works. Drop what doesn’t.',
    lede: 'Every 7 days, Reflect. Then Keep, Adjust or Drop each habit.',
    screen: '04-iterate.jpg',
    alt: 'Iterate: Keep, Adjust or Drop each habit for the next Phase',
    tilt: -3,
    flip: true,
    phase: 'done'
  },
  {
    title: 'One Phase at a time.',
    lede: 'Each Phase you finish moves you across the map.',
    screen: '05-journey.jpg',
    alt: "The Journey: your Campaign's Phases on the map",
    phase: 'current',
    journey: true
  },
  {
    title: 'Miss a day. Go again.',
    lede: 'There’s no streak to break. A missed day is something to learn from.',
    screen: '06-arena.jpg',
    alt: "The Arena: today's habits",
    tilt: 3,
    flip: true,
    phase: 'ahead',
    promises: ['No streaks', 'No leaderboards', 'Nothing you write leaves your phone']
  }
];

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Elevated, back to top">
      <img className="logo" src={LOGO_SRC} alt="" width="30" height="30" />
      <span className="word display">Elevated</span>
    </a>
  );
}

function Phone({ screen, alt, tilt = 0, journey = false }) {
  return (
    <figure
      className="phone"
      style={tilt ? { '--tilt': `${tilt}deg` } : undefined}
      data-journey-phone={journey ? '' : undefined}
    >
      <div className="rim">
        <div className="face">
          <img
            className="screen"
            src={`${IMG}screens/${screen}`}
            alt={alt}
            loading="lazy"
            width="1206"
            height="2622"
          />
          <span className="island" />
        </div>
      </div>
    </figure>
  );
}

function IdentityCard() {
  return (
    <div className="identity" role="group" aria-label="Identity, from the Kit">
      <p className="ov">Identity</p>
      <ul className="rows">
        {ATTRIBUTES.map(({ icon, name, piece, marks }) => (
          <li key={name} className={`arow${marks ? '' : ' dim'}`}>
            <svg className="ico" viewBox="0 0 100 100" aria-hidden="true">
              <path
                d={ICON[icon]}
                fill="none"
                stroke="currentColor"
                strokeWidth="6.8"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </svg>
            <span className="names">
              <span className="nm">{name}</span>
              <span className="sub">{piece}</span>
            </span>
            <span className="pips" aria-hidden="true">
              {Array.from({ length: 10 }, (_, i) => (
                <i key={i} className={i < marks ? 'lit' : undefined} />
              ))}
            </span>
            <span className="cnt" aria-label={`${marks} marks`}>
              {marks}
            </span>
            <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
              <path
                d="M4.5 2.5L8 6l-3.5 3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Landing() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [signup, setSignup] = useState(null);

  useEffect(() => {
    // Returning visitors who already signed up skip straight to the confirmation.
    setSignup(readStoredSignup());

    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToWaitlist = useCallback(
    (event) => {
      event.preventDefault();
      const section = document.getElementById('join');
      if (!section) return;

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      section.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });

      // Drop the cursor straight into the field once the scroll has settled.
      if (!signup) {
        setTimeout(() => document.getElementById(CLOSE_EMAIL_ID)?.focus({ preventScroll: true }), 650);
      }
    },
    [signup]
  );

  return (
    <div className="page" style={{ '--mtn': `url("${IMG}mountains.jpg")` }}>
      <div className="dots" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <JourneyPath />

      <header className="nav" data-scrolled={isScrolled}>
        <div className="wrap nav-in">
          <Brand />
          <a className="btn btn-primary btn-sm" href="#join" onClick={scrollToWaitlist}>
            {signup ? 'You’re on the list' : 'Join the waitlist'}
          </a>
        </div>
      </header>

      <main id="top">
        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <section className="hero" data-phase="origin">
          <div className="mountains hero-mtn" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 className="display h1">
                <span className="line">Forge who</span>
                <span className="line">
                  <span className="box">You</span> are.
                </span>
              </h1>
              <p className="lede">Whatever the goal, every habit you finish forges your Armour.</p>
              <WaitlistForm signup={signup} onJoined={setSignup} />
            </div>

            <div className="hero-art">
              <div className="glow" aria-hidden="true" />
              <img
                className="knight"
                src={`${IMG}knight.png`}
                alt="The Knight you forge in Elevated, in full armour"
                width="714"
                height="1756"
              />
              <IdentityCard />
            </div>
          </div>
        </section>

        {/* ── The five ideas, one Phase each ──────────────────────────── */}
        {SECTIONS.map((section) => (
          <section
            key={section.title}
            className={`feature${section.flip ? ' flip' : ''}`}
            data-phase={section.phase}
          >
            {section.journey && <div className="mountains feature-mtn" aria-hidden="true" />}
            <div className="wrap feature-grid">
              <Reveal className="copy">
                <h2 className="display h2">{section.title}</h2>
                <p className="lede">{section.lede}</p>
                {section.promises && (
                  <ul className="promises">
                    {section.promises.map((promise) => (
                      <li key={promise}>
                        <span className="tick" aria-hidden="true" />
                        {promise}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>

              <Reveal className="art" delay={120}>
                {!section.journey && <div className="glow" aria-hidden="true" />}
                {section.promises ? (
                  <div className="arena">
                    <Phone screen={section.screen} alt={section.alt} tilt={section.tilt} />
                    <img
                      className="done-card"
                      src={`${IMG}habit-done.png`}
                      alt="Logging a habit: Wake at 6:15 done. Did the system help today?"
                      loading="lazy"
                      width="1206"
                      height="1098"
                    />
                  </div>
                ) : (
                  <Phone
                    screen={section.screen}
                    alt={section.alt}
                    tilt={section.tilt}
                    journey={section.journey}
                  />
                )}
              </Reveal>
            </div>
          </section>
        ))}

        {/* ── Closing call to action ───────────────────────────────────── */}
        <section className="close" id="join" data-phase="ahead">
          <div className="mountains close-mtn" aria-hidden="true" />
          <Reveal className="wrap close-in">
            <h2 className="display h2">Start forging.</h2>
            <p className="lede">Join the waitlist and we&rsquo;ll email you when the beta opens on your phone.</p>
            <WaitlistForm signup={signup} onJoined={setSignup} emailInputId={CLOSE_EMAIL_ID} />
          </Reveal>
        </section>
      </main>

      <footer>
        <div className="wrap foot-in">
          <Brand />
          <p>&copy; {new Date().getFullYear()} Elevated</p>
        </div>
      </footer>
    </div>
  );
}
