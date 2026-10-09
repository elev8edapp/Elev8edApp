import React, { useEffect, useState } from 'react';

/**
 * A dotted Journey path down the page, one Phase per section, drawn like the app's map:
 * walked Phases are white dots, the current one is a ring, the ones ahead are grey rings.
 * It reads the sections' `data-phase` and the Journey phone's `data-journey-phone`, and only
 * shows on wide screens (the CSS hides it below 900px).
 */
export default function JourneyPath() {
  const [geo, setGeo] = useState(null);

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 900px)');
    let frame = 0;

    const measure = () => {
      if (!wide.matches) {
        setGeo(null);
        return;
      }
      const width = document.documentElement.clientWidth;
      const height = document.documentElement.scrollHeight;
      const top = (el) => el.getBoundingClientRect().top + window.scrollY;
      const cx = width / 2;

      const nodes = [...document.querySelectorAll('[data-phase]')].map((section, i) => {
        const heading = section.querySelector('h1, h2');
        const y = section.dataset.phase === 'origin' || !heading
          ? top(section) + section.offsetHeight - 36
          : top(heading) + 18;
        return { x: cx + (i % 2 ? 16 : -16), y, kind: section.dataset.phase };
      });
      if (nodes.length < 2) return;

      let main = `M ${nodes[0].x} ${nodes[0].y}`;
      for (let i = 0; i < nodes.length - 1; i += 1) {
        const a = nodes[i];
        const b = nodes[i + 1];
        const half = (b.y - a.y) / 2;
        main += ` C ${a.x} ${a.y + half} ${b.x} ${b.y - half} ${b.x} ${b.y}`;
      }

      // From the current Phase, a branch runs into the Journey phone's map.
      let branch = null;
      const current = nodes.find((n) => n.kind === 'current');
      const phone = document.querySelector('[data-journey-phone]');
      if (current && phone) {
        const r = phone.getBoundingClientRect();
        const ex = r.left + r.width * 0.5;
        const ey = r.top + window.scrollY + r.height * 0.16;
        branch = `M ${current.x} ${current.y} C ${current.x + 120} ${current.y - 10} ${ex - 40} ${ey - 90} ${ex} ${ey}`;
      }

      setGeo({ width, height, main, branch, nodes });
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };

    schedule();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    observer?.observe(document.body);
    window.addEventListener('resize', schedule);
    wide.addEventListener?.('change', schedule);
    document.fonts?.ready.then(schedule);

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('resize', schedule);
      wide.removeEventListener?.('change', schedule);
    };
  }, []);

  if (!geo) return null;

  const dotted = {
    fill: 'none',
    stroke: 'rgba(255,255,255,.42)',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeDasharray: '0.1 10'
  };

  return (
    <svg
      className="path"
      aria-hidden="true"
      width={geo.width}
      height={geo.height}
      viewBox={`0 0 ${geo.width} ${geo.height}`}
    >
      <defs>
        <radialGradient id="phase-glow">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={geo.main} {...dotted} />
      {geo.branch && <path d={geo.branch} {...dotted} />}
      {geo.nodes.map((n, i) => {
        if (n.kind === 'origin') return <ellipse key={i} cx={n.x} cy={n.y} rx="7.5" ry="4.5" fill="#fff" />;
        if (n.kind === 'done') return <circle key={i} cx={n.x} cy={n.y} r="5" fill="#fff" />;
        if (n.kind === 'current') {
          return (
            <g key={i}>
              <circle cx={n.x} cy={n.y} r="26" fill="url(#phase-glow)" />
              <circle cx={n.x} cy={n.y} r="7" fill="#000" stroke="#fff" strokeWidth="2" />
              <circle cx={n.x} cy={n.y} r="2.5" fill="#fff" />
            </g>
          );
        }
        return <circle key={i} cx={n.x} cy={n.y} r="5" fill="none" stroke="#979797" strokeWidth="1.5" />;
      })}
    </svg>
  );
}
