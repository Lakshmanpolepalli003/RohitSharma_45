import React, { useState, useEffect, useRef, useCallback } from 'react';
import { quotes } from '../data/data';
import { useScrollReveal } from '../hooks/useScrollReveal';

/* ─────────────────────────────────────────────
   Constants
───────────────────────────────────────────── */
const AUTOPLAY_DELAY = 6000;

/* ─────────────────────────────────────────────
   Featured quote (bottom quote → first slide)
───────────────────────────────────────────── */
const FEATURED = {
  text: "Cricket is not just my profession. It's my religion, my identity, my everything.",
  context: 'ROHIT SHARMA',
  source: 'Press Conference',
  featured: true,
};

/* ─────────────────────────────────────────────
   Scoped CSS
───────────────────────────────────────────── */
const CSS = `
  @keyframes qs-progress {
    from { transform: scaleX(0); }
    to   { transform: scaleX(1); }
  }
  @keyframes qs-float-a {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50%       { transform: translateY(-14px) rotate(3deg); }
  }
  @keyframes qs-float-b {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50%       { transform: translateY(10px) rotate(-4deg); }
  }
  .qs-card-enter { animation: qs-fade-in 0.7s cubic-bezier(0.22,1,0.36,1) both; }
  @keyframes qs-fade-in {
    from { opacity: 0; transform: translateY(18px) scale(0.98); }
    to   { opacity: 1; transform: translateY(0)    scale(1);    }
  }
  .qs-progress-bar {
    transform-origin: left center;
    animation: qs-progress var(--qs-delay, 6000ms) linear both;
  }
  .qs-progress-bar.paused { animation-play-state: paused; }
  .qs-progress-bar.reset  { animation: none; }

  .qs-dot {
    border-radius: 999px;
    cursor: pointer;
    transition: background 0.3s ease, width 0.35s ease;
  }
  .qs-arrow {
    width: 48px; height: 48px;
    border-radius: 50%;
    border: 1px solid rgba(212,160,23,0.3);
    background: rgba(13,20,39,0.85);
    color: #d4a017;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    transition: background 0.25s, border-color 0.25s, transform 0.2s;
    backdrop-filter: blur(10px);
    flex-shrink: 0;
    outline: none;
  }
  .qs-arrow:hover {
    background: rgba(212,160,23,0.18);
    border-color: #d4a017;
    transform: scale(1.1);
  }
  .qs-arrow:active { transform: scale(0.95); }
  .qs-arrow:focus-visible { box-shadow: 0 0 0 3px rgba(212,160,23,0.5); }
`;

/* ─────────────────────────────────────────────
   Arrow button component
───────────────────────────────────────────── */
function Arrow({ direction, onClick }) {
  return (
    <button className="qs-arrow" onClick={onClick} aria-label={direction === 'prev' ? 'Previous quote' : 'Next quote'}>
      {direction === 'prev' ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      )}
    </button>
  );
}

/* ─────────────────────────────────────────────
   Quote card
───────────────────────────────────────────── */
function QuoteCard({ quote, animKey, paused }) {
  return (
    <div
      key={animKey}
      className="qs-card-enter relative overflow-hidden rounded-3xl mx-auto"
      style={{
        maxWidth: '900px',
        width: '100%',
        background: 'rgba(17,26,50,0.72)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(212,160,23,0.28)',
        boxShadow: '0 0 0 1px rgba(212,160,23,0.08), 0 8px 60px rgba(0,0,0,0.5), 0 0 80px rgba(212,160,23,0.07)',
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] rounded-t-3xl"
        style={{ background: 'linear-gradient(90deg, transparent 0%, #d4a017 30%, #d4a017 70%, transparent 100%)' }}
      />

      {/* Watermark quote mark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: 'clamp(16rem, 40vw, 28rem)',
            lineHeight: 0.8,
            color: '#d4a017',
            opacity: 0.03,
            userSelect: 'none',
          }}
        >
          "
        </span>
      </div>

      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-3xl overflow-hidden" style={{ zIndex: 10 }}>
        <div
          className={`qs-progress-bar h-full ${paused ? 'paused' : ''}`}
          style={{
            background: 'linear-gradient(90deg, #d4a017, rgba(212,160,23,0.4))',
            '--qs-delay': `${AUTOPLAY_DELAY}ms`,
          }}
        />
      </div>

      <div className="relative z-10 px-8 sm:px-14 py-12 sm:py-16 flex flex-col items-center text-center">

        {/* Large gold quote icon */}
        <div
          className="flex items-center justify-center mb-8 rounded-2xl flex-shrink-0"
          style={{
            width: '64px', height: '64px',
            background: 'rgba(212,160,23,0.1)',
            border: '1px solid rgba(212,160,23,0.2)',
            boxShadow: '0 0 24px rgba(212,160,23,0.15)',
          }}
        >
          <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24" style={{ color: '#d4a017' }}>
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
        </div>

        {/* Quote text */}
        <p
          className="relative z-10 mb-10 font-medium leading-relaxed"
          style={{
            fontSize: 'clamp(1.05rem, 2.8vw, 1.45rem)',
            color: 'rgba(255,255,255,0.9)',
            fontStyle: 'italic',
            letterSpacing: '0.01em',
            maxWidth: '720px',
          }}
        >
          "{quote.text}"
        </p>

        {/* Attribution divider */}
        <div className="flex items-center gap-4 mb-5 w-full max-w-[320px]">
          <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,160,23,0.5))' }} />
          <div
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ background: '#d4a017', boxShadow: '0 0 8px rgba(212,160,23,0.8)' }}
          />
          <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, rgba(212,160,23,0.5), transparent)' }} />
        </div>

        {/* Context */}
        <div className="flex flex-col items-center gap-1">
          <span
            className="font-black tracking-[0.18em] text-sm uppercase"
            style={{ color: '#d4a017' }}
          >
            {quote.context}
          </span>
          {quote.source && (
            <span className="text-xs tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.35)' }}>
              {quote.source}
            </span>
          )}
        </div>
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[1px]"
        style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(212,160,23,0.3) 50%, transparent 100%)' }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────
   Section
───────────────────────────────────────────── */
export default function Quotes() {
  const [headerRef, headerVisible] = useScrollReveal(0.2);
  const allQuotes = [FEATURED, ...quotes];
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  const goTo = useCallback((index) => {
    const next = (index + allQuotes.length) % allQuotes.length;
    setCurrent(next);
    setAnimKey(k => k + 1);
  }, [allQuotes.length]);

  const prev = useCallback(() => goTo(current - 1), [current, goTo]);
  const next = useCallback(() => goTo(current + 1), [current, goTo]);

  /* Autoplay */
  useEffect(() => {
    if (paused) { clearTimeout(timerRef.current); return; }
    timerRef.current = setTimeout(() => goTo(current + 1), AUTOPLAY_DELAY);
    return () => clearTimeout(timerRef.current);
  }, [current, paused, goTo]);

  return (
    <section
      id="quotes"
      className="py-24 relative overflow-hidden"
      style={{ background: '#0a0f1e' }}
    >
      <style>{CSS}</style>

      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute rounded-full"
          style={{
            width: '600px', height: '600px',
            background: 'radial-gradient(circle, rgba(212,160,23,0.08) 0%, transparent 70%)',
            right: '-15%', bottom: '-10%',
            animation: 'qs-float-a 9s ease-in-out infinite',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: '400px', height: '400px',
            background: 'radial-gradient(circle, rgba(30,90,200,0.06) 0%, transparent 70%)',
            left: '-10%', top: '15%',
            animation: 'qs-float-b 12s ease-in-out infinite',
          }}
        />
        {/* Decorative gold specks */}
        {[
          { top: '18%', left: '8%',  size: 3, op: 0.25 },
          { top: '72%', left: '12%', size: 2, op: 0.18 },
          { top: '35%', right: '7%', size: 4, op: 0.2  },
          { top: '82%', right: '14%',size: 2, op: 0.15 },
          { top: '55%', left: '5%',  size: 2, op: 0.12 },
        ].map((s, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: s.size, height: s.size,
              background: '#d4a017',
              opacity: s.op,
              top: s.top, left: s.left, right: s.right,
            }}
          />
        ))}
      </div>

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 relative z-10">

        {/* ── Section heading ── */}
        <div
          ref={headerRef}
          className="text-center mb-16 transition-all duration-700"
          style={{ opacity: headerVisible ? 1 : 0, transform: headerVisible ? 'translateY(0)' : 'translateY(30px)' }}
        >
          <p className="section-label">WORDS</p>
          <h2 className="section-title">
            ROHIT IN <span className="gold">QUOTES</span>
          </h2>
          <div className="section-divider" />
        </div>

        {/* ── Quote counter ── */}
        <div className="flex justify-center mb-8">
          <div
            className="px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.2em] uppercase"
            style={{
              background: 'rgba(212,160,23,0.08)',
              border: '1px solid rgba(212,160,23,0.2)',
              color: 'rgba(212,160,23,0.7)',
            }}
          >
            {String(current + 1).padStart(2, '0')} / {String(allQuotes.length).padStart(2, '0')}
          </div>
        </div>

        {/* ── Carousel row ── */}
        <div
          className="flex items-center gap-4 sm:gap-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Arrow direction="prev" onClick={prev} />

          <div className="flex-1 min-w-0">
            <QuoteCard
              key={animKey}
              quote={allQuotes[current]}
              animKey={animKey}
              paused={paused}
            />
          </div>

          <Arrow direction="next" onClick={next} />
        </div>

        {/* ── Pagination dots ── */}
        <div className="flex items-center justify-center gap-2 mt-10">
          {allQuotes.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to quote ${i + 1}`}
              className="qs-dot"
              style={{
                width: i === current ? '26px' : '7px',
                height: '7px',
                background: i === current ? '#d4a017' : 'rgba(255,255,255,0.18)',
                border: 'none',
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}