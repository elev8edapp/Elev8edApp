import React, { createContext, useContext, useEffect, useState } from 'react';
import useInView from '../lib/useInView';

/*
 * Pieces of the app, rebuilt in code so they stay sharp on any screen and can move.
 * Each one sits in a Stage: a real screenshot in an iPhone frame, with the parts
 * pulled out over it. A Stage goes "live" once it scrolls into view, and the parts
 * play their small moment then (a habit ticks, a mark lands, a choice is made).
 */

const BASE = import.meta.env.BASE_URL;
const LiveContext = createContext(false);

/* ElevatedIcon's lines on a 0–100 grid. */
const ICON = {
  helm: 'M26 88L26 40Q26 13 50 12Q74 13 74 40L74 88ZM34 46L66 46M50 46L50 74',
  chest: 'M38 16L18 24L12 46L28 50L30 78Q50 94 70 78L72 50L88 46L82 24L62 16Q50 30 38 16ZM50 23L50 86',
  legs: 'M26 14L74 14L78 86L56 86L50 38L44 86L22 86ZM25.4 24L74.6 24M23.7 56L47.8 56M52.2 56L76.3 56',
  sword: 'M86 14L84 28L40 72L28 60L72 16ZM22 54L46 78M34 66L16 84',
  flag: 'M24 88L24 12M24 16L78 16L66 34L78 52L24 52'
};

export function Icon({ name, className = 'ico' }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <path
        d={ICON[name]}
        fill="none"
        stroke="currentColor"
        strokeWidth="6.8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Phone({ screen, alt, journey = false }) {
  return (
    <figure className="phone" data-journey-phone={journey ? '' : undefined}>
      <div className="rim">
        <div className="face">
          <img
            className="screen"
            src={`${BASE}img/screens/${screen}`}
            alt={alt}
            loading="lazy"
            width="840"
            height="1826"
          />
          <span className="island" />
        </div>
      </div>
    </figure>
  );
}

export function Stage({ screen, alt, journey, className = '', children }) {
  const [ref, live] = useInView();
  return (
    <div ref={ref} className={`stage ${className}`} data-live={live ? 'true' : undefined}>
      {screen && <Phone screen={screen} alt={alt} journey={journey} />}
      <LiveContext.Provider value={live}>{children}</LiveContext.Provider>
    </div>
  );
}

/** Counts up to `to` once its Stage is live. Reduced motion shows the number straight away. */
function CountUp({ to, from = 0, ms = 1100 }) {
  const live = useContext(LiveContext);
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!live) {
      setValue(from);
      return undefined;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(to);
      return undefined;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / ms);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(from + (to - from) * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [live, to, from, ms]);

  return value;
}

function Pips({ lit, next = false }) {
  return (
    <span className="pips" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => (
        <i key={i} className={i < lit ? 'lit' : next && i === lit ? 'new' : undefined} />
      ))}
    </span>
  );
}

function Slant({ value }) {
  const lit = Math.round(value / 10);
  return (
    <span className="slant" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => (
        <i key={i} className={i < lit ? 'lit' : undefined} />
      ))}
    </span>
  );
}

/* ── Arena ─────────────────────────────────────────────────────────────── */

/** The habit card from the Arena. It ticks itself done when the Stage goes live. */
export function HabitCard() {
  return (
    <div className="pop card habit" style={{ '--d': '0ms' }}>
      <span className="check" aria-hidden="true" />
      <span className="habit-t">
        No phone for the first 30 minutes after I wake up
        <span className="habit-s">30 min</span>
      </span>
    </div>
  );
}

const RESULTS = [
  { href: '#sword', icon: 'sword', part: 'Sword', gain: '+3 Willpower' },
  { href: '#kit', icon: 'helm', part: 'Kit', gain: '+1 mark on Clarity' },
  { href: '#journey', icon: 'flag', part: 'Journey', gain: 'Phase 02, day 1 of 7' }
];

/** What one finished habit does, in three places. Each one links to its section. */
export function Results() {
  return (
    <ul className="pop results" aria-label="What finishing a habit does">
      {RESULTS.map(({ href, icon, part, gain }, i) => (
        <li key={part} style={{ '--d': `${900 + i * 160}ms` }}>
          <a className="card res" href={href}>
            <span className="res-top">
              <Icon name={icon} className="ico-s" />
              <span className="ov res-part">{part}</span>
            </span>
            <span className="res-gain">{gain}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ── Sword ─────────────────────────────────────────────────────────────── */

export function SwordCard() {
  return (
    <div className="pop card sword-card" style={{ '--d': '0ms' }}>
      <div className="sword-head">
        <p className="ov">Your Sword today</p>
        <Icon name="sword" className="ico-s" />
      </div>
      <p className="sharp">
        <span className="sharp-n">
          <CountUp to={56} />
        </span>
        <span className="sharp-l">Sharpness</span>
      </p>
      <Slant value={56} />
      <div className="split">
        <div>
          <p className="ov">Dopamine</p>
          <p className="split-n">48</p>
          <span className="bar" style={{ '--v': 0.48 }} />
        </div>
        <div>
          <p className="ov">Willpower</p>
          <p className="split-n">64</p>
          <span className="bar" style={{ '--v': 0.64 }} />
        </div>
      </div>
    </div>
  );
}

export function ShieldCard() {
  return (
    <div className="pop card shield" style={{ '--d': '350ms' }}>
      <p className="ov">Shield · Heavy drain</p>
      <p className="card-t">Mornings cost your focus the most.</p>
      <div className="btns">
        <span className="b b-solid">
          Don’t open <em>+1</em>
        </span>
        <span className="b b-line">Open in 5s</span>
      </div>
    </div>
  );
}

export function SharpenCard() {
  return (
    <div className="pop card sharpen" style={{ '--d': '600ms' }}>
      <p className="ov">Sharpen</p>
      <p className="card-t">Meditate, stare at a wall or be bored. Every app stays locked.</p>
      <div className="seg" aria-hidden="true">
        <span className="on">10 min · +10</span>
        <span>20 min · +20</span>
      </div>
    </div>
  );
}

/* ── Kit ───────────────────────────────────────────────────────────────── */

const ATTRIBUTES = [
  { icon: 'helm', name: 'Clarity', piece: 'Helmet', marks: 4, next: true },
  { icon: 'chest', name: 'Strength', piece: 'Chestplate', marks: 3 },
  { icon: 'legs', name: 'Discipline', piece: 'Legs', marks: 3 }
];

/** The Kit's Identity card. Clarity gets its fifth mark when the Stage goes live. */
export function IdentityCard() {
  return (
    <div className="pop card idcard" role="group" aria-label="Identity, from the Kit" style={{ '--d': '0ms' }}>
      <p className="ov">Identity</p>
      <ul className="rows">
        {ATTRIBUTES.map(({ icon, name, piece, marks, next }) => (
          <li key={name} className={`arow${next ? ' sel' : ''}`}>
            <Icon name={icon} />
            <span className="names">
              <span className="nm">{name}</span>
              <span className="sub">{piece}</span>
            </span>
            <Pips lit={marks} next={next} />
            {next ? (
              <span className="cnt swap" aria-label={`${marks + 1} marks`}>
                <span className="was">{marks}</span>
                <span className="now">{marks + 1}</span>
              </span>
            ) : (
              <span className="cnt" aria-label={`${marks} marks`}>
                {marks}
              </span>
            )}
          </li>
        ))}
      </ul>
      <p className="ov ov-gap">Daily focus</p>
      <ul className="rows">
        <li className="arow">
          <Icon name="sword" />
          <span className="names">
            <span className="nm">Focus</span>
            <span className="sub">Sword</span>
          </span>
          <Slant value={56} />
          <span className="cnt">56</span>
        </li>
      </ul>
      <span className="mark-tag" aria-hidden="true">
        +1 mark
      </span>
    </div>
  );
}

/* ── Journey ───────────────────────────────────────────────────────────── */

export function PlanCard() {
  return (
    <div className="pop card plan" style={{ '--d': '0ms' }}>
      <p className="card-t">No phone for the first 30 minutes after I wake up</p>
      <dl>
        <div>
          <dt className="ov">If-then</dt>
          <dd>If I reach for it, I put it back and drink water first.</dd>
        </div>
        <div>
          <dt className="ov">Setup</dt>
          <dd>Phone charges outside the bedroom.</dd>
        </div>
      </dl>
    </div>
  );
}

const REFLECT = [
  { habit: 'No phone after waking', pick: 0 },
  { habit: 'Read 10 pages at night', pick: 1 }
];

export function ReflectCard() {
  return (
    <div className="pop card reflect" style={{ '--d': '300ms' }}>
      <p className="ov">Reflect · Phase 01</p>
      <ul>
        {REFLECT.map(({ habit, pick }, row) => (
          <li key={habit}>
            <span className="rf-h">{habit}</span>
            <span className="seg seg-sm">
              {['Keep', 'Adjust', 'Drop'].map((word, i) => (
                <span
                  key={word}
                  className={i === pick ? 'pick' : undefined}
                  style={i === pick ? { '--d2': `${900 + row * 350}ms` } : undefined}
                >
                  {word}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
