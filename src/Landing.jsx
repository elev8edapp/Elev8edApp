import React, { useCallback, useEffect, useState } from 'react';
import Reveal from './components/Reveal';
import WaitlistForm from './components/WaitlistForm';
import JourneyPath from './components/JourneyPath';
import {
  Stage,
  HabitCard,
  Results,
  SwordCard,
  ShieldCard,
  SharpenCard,
  IdentityCard,
  PlanCard,
  ReflectCard
} from './components/AppParts';
import { readStoredSignup } from './lib/waitlist';
import { TESTFLIGHT_URL } from './config';

const BASE = import.meta.env.BASE_URL;
const LOGO_SRC = `${BASE}favicon.png`;
const CLOSE_EMAIL_ID = 'waitlist-email';

const NAV = [
  { href: '#sword', label: 'Sword' },
  { href: '#kit', label: 'Kit' },
  { href: '#journey', label: 'Journey' }
];

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Elevated, back to top">
      <img className="logo" src={LOGO_SRC} alt="" width="30" height="30" />
      <span className="word display">Elevated</span>
    </a>
  );
}

function Points({ items }) {
  return (
    <dl className="points">
      {items.map(([name, text]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

function Promises({ items }) {
  return (
    <ul className="promises">
      {items.map((promise) => (
        <li key={promise}>
          <span className="tick" aria-hidden="true" />
          {promise}
        </li>
      ))}
    </ul>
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
    <div className="page" style={{ '--mtn': `url("${BASE}img/mountains.jpg")` }}>
      <div className="dots" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <JourneyPath />

      <header className="nav" data-scrolled={isScrolled}>
        <div className="wrap nav-in">
          <Brand />
          <nav className="nav-links" aria-label="Sections">
            {NAV.map(({ href, label }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          {signup?.device === 'iOS' ? (
            <a className="btn btn-primary btn-sm" href={TESTFLIGHT_URL} target="_blank" rel="noopener">
              Open TestFlight
            </a>
          ) : (
            <a className="btn btn-primary btn-sm" href="#join" onClick={scrollToWaitlist}>
              {signup ? 'You’re on the list' : 'Join the beta'}
            </a>
          )}
        </div>
      </header>

      <main id="top">
        {/* ── The Arena: where it all connects ─────────────────────────── */}
        <section className="hero" data-phase="origin">
          <div className="mountains hero-mtn" aria-hidden="true" />
          <div className="wrap split-grid">
            <div className="copy">
              <p className="ov eyebrow">The Arena</p>
              <h1 className="display h1">
                <span className="line">Forge who</span>
                <span className="line">
                  <span className="box">You</span> are.
                </span>
              </h1>
              <p className="lede">
                Finish a habit in the Arena. It sharpens your Sword, forges your Armour and moves your
                Journey forward.
              </p>
              <WaitlistForm signup={signup} onJoined={setSignup} />
            </div>

            <div className="art">
              <div className="glow" aria-hidden="true" />
              <Stage className="stage-arena" screen="arena.jpg" alt="The Arena: today's habits, under the Coaching card">
                <div className="col-arena">
                  <HabitCard />
                  <Results />
                </div>
              </Stage>
            </div>
          </div>
        </section>

        {/* ── The Sword ────────────────────────────────────────────────── */}
        <section className="feature" id="sword" data-phase="done">
          <div className="wrap split-grid">
            <Reveal className="copy">
              <p className="ov eyebrow">The Sword</p>
              <h2 className="display h2">Your Sword is your focus.</h2>
              <p className="lede">
                It’s the difference between doing what you say you’ll do and not doing it. It runs on two
                things.
              </p>
              <Points
                items={[
                  ['Dopamine', 'Drops while you’re in the apps that pull you hardest. Comes back when you’re off your phone.'],
                  ['Willpower', 'Grows every time you do the hard thing.'],
                  ['Shield', 'A pause before those apps open. Choose not to, and you earn focus back.'],
                  ['Sharpen', 'Stuck scrolling? Put the phone down for 10 or 20 minutes and reset.']
                ]}
              />
            </Reveal>

            <div className="art">
              <div className="glow" aria-hidden="true" />
              <Stage className="stage-sword">
                <SwordCard />
                <ShieldCard />
                <SharpenCard />
              </Stage>
            </div>
          </div>
        </section>

        {/* ── The Kit ──────────────────────────────────────────────────── */}
        <section className="feature flip" id="kit" data-phase="done">
          <div className="wrap split-grid">
            <Reveal className="copy">
              <p className="ov eyebrow">The Kit</p>
              <h2 className="display h2">Your Armour is who you’re becoming.</h2>
              <p className="lede">
                What you do now mirrors who you believe you are. Choose the traits of the person you want to
                become. Every habit adds a mark, and every 10 marks forge a new plate.
              </p>
              <Promises items={['Marks only add up', 'A bad week takes nothing away']} />
            </Reveal>

            <div className="art">
              <div className="glow" aria-hidden="true" />
              <Stage className="stage-kit" screen="kit.jpg" alt="The Kit: the Helmet, with Clarity, Strength, Discipline and the Sword">
                <IdentityCard />
              </Stage>
            </div>
          </div>
        </section>

        {/* ── The Journey ──────────────────────────────────────────────── */}
        <section className="feature" id="journey" data-phase="current">
          <div className="mountains feature-mtn" aria-hidden="true" />
          <div className="wrap split-grid">
            <Reveal className="copy">
              <p className="ov eyebrow">The Journey</p>
              <h2 className="display h2">Your system takes you there.</h2>
              <p className="lede">
                Set a flag for where you’re heading. Then build the system that gets you there, one habit at a
                time.
              </p>
              <Points
                items={[
                  ['If-then', 'Know exactly how to get back on when you slip.'],
                  ['Setup', 'Get ready the night before, so the habit is easy to start.'],
                  ['Reflect', 'Every 7 days, keep what works and change what doesn’t.']
                ]}
              />
              <Promises items={['No streaks to break', 'No leaderboards']} />
            </Reveal>

            <div className="art">
              <Stage
                className="stage-journey"
                screen="journey.jpg"
                alt="The Journey: the campaign objective, Cut my screen time in half, and Phase 02 on the map"
                journey
              >
                <div className="col-journey">
                  <PlanCard />
                  <ReflectCard />
                </div>
              </Stage>
            </div>
          </div>
        </section>

        {/* ── Closing call to action ───────────────────────────────────── */}
        <section className="close" id="join" data-phase="ahead">
          <div className="mountains close-mtn" aria-hidden="true" />
          <Reveal className="wrap close-in">
            <h2 className="display h2">Start forging.</h2>
            <p className="lede">
              The iPhone beta is open now. Leave your email and you&rsquo;ll get the TestFlight link straight
              away. On Android, we&rsquo;ll email you when it opens.
            </p>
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
