import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const players = [
  {
    name: 'Rohit Sharma',
    flag: '🇮🇳',
    odi: { runs: 10866, avg: 49.16, sr: 90.34, hundreds: 31 },
    t20i: { runs: 4231, avg: 32.05, sr: 140.89, hundreds: 5 },
    highlight: true,
  },
  {
    name: 'Virat Kohli',
    flag: '🇮🇳',
    odi: { runs: 13848, avg: 58.18, sr: 93.62, hundreds: 50 },
    t20i: { runs: 4188, avg: 52.73, sr: 137.96, hundreds: 1 },
    highlight: false,
  },  
  {
    name: 'Sachin Tendulkar',
    flag: '🇮🇳',
    odi: { runs: 18426, avg: 44.83, sr: 86.23, hundreds: 49 },
    t20i: { runs: 10, avg: 10, sr: 83.33, hundreds: 0 },
    highlight: false,
  },
  {
    name: 'MS Dhoni',
    flag: '🇮🇳',
    odi: { runs: 10773, avg: 50.58, sr: 87.56, hundreds: 10 },
    t20i: { runs: 1617, avg: 37.6, sr: 126.13, hundreds: 0 },
    highlight: false,
  },
];

const FORMATS = ['odi', 't20i'];
const FORMAT_LABELS = { odi: 'ODI', t20i: 'T20I' };

function CompareBar({ value, max, highlight }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: `${pct}%`,
            background: highlight ? 'linear-gradient(90deg, #d4a017, #f0d060)' : 'rgba(255,255,255,0.25)',
          }}
        />
      </div>
      <span
        className="text-sm font-bold w-16 text-right"
        style={{ color: highlight ? '#d4a017' : 'rgba(255,255,255,0.7)' }}
      >
        {value.toLocaleString()}
      </span>
    </div>
  );
}

export default function CareerComparison() {
  const [format, setFormat] = useState('odi');
  const [headerRef, headerVisible] = useScrollReveal(0.2);
  const [tableRef, tableVisible] = useScrollReveal(0.1);

  const maxRuns = Math.max(...players.map(p => p[format].runs));
  const maxAvg = Math.max(...players.map(p => p[format].avg));
  const maxSR = Math.max(...players.map(p => p[format].sr));

  return (
    <section id="comparison" className="py-24 relative" style={{ background: '#0a0f1e' }}>
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute rounded-full blur-3xl" style={{ width: '400px', height: '400px', background: '#1e3a8a', right: '-5%', top: '30%', opacity: 0.07 }} />
      </div>

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 relative z-10">
        <div
          ref={headerRef}
          className="text-center mb-12 transition-all duration-700"
          style={{ opacity: headerVisible ? 1 : 0, transform: headerVisible ? 'translateY(0)' : 'translateY(30px)' }}
        >
          <p className="section-label">COMPARISONS</p>
          <h2 className="section-title">
            CAREER <span className="gold">COMPARISON</span>
          </h2>
          <div className="section-divider" />
        </div>

        {/* Format toggle */}
        <div
          className="flex justify-center gap-3 mb-10 transition-all duration-700"
          style={{ opacity: headerVisible ? 1 : 0, transitionDelay: '200ms' }}
        >
          {FORMATS.map(f => (
            <button
              key={f}
              onClick={() => setFormat(f)}
              className="tab-btn"
              style={{
                borderColor: format === f ? '#d4a017' : 'rgba(212,160,23,0.3)',
                color: format === f ? '#d4a017' : 'rgba(255,255,255,0.6)',
                background: 'transparent',
                padding: '0.5rem 1.75rem',
                borderRadius: '8px',
                fontWeight: 600,
                border: `1px solid ${format === f ? '#d4a017' : 'rgba(212,160,23,0.3)'}`,
                cursor: 'pointer',
                transition: 'all 0.25s ease',
              }}
            >
              {FORMAT_LABELS[f]}
            </button>
          ))}
        </div>

        {/* Comparison Table */}
        <div
          ref={tableRef}
          className="rounded-2xl overflow-hidden transition-all duration-700"
          style={{
            background: 'linear-gradient(135deg, #0d1427, #111a32)',
            border: '1px solid rgba(212,160,23,0.1)',
            opacity: tableVisible ? 1 : 0,
            transform: tableVisible ? 'translateY(0)' : 'translateY(30px)',
          }}
        >
          {/* Header row */}
          <div
            className="grid grid-cols-5 gap-4 px-6 py-4 text-xs font-bold tracking-wider"
            style={{ background: 'rgba(212,160,23,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)', color: '#d4a017' }}
          >
            <div>PLAYER</div>
            <div>RUNS</div>
            <div>AVERAGE</div>
            <div>STRIKE RATE</div>
            <div>100s</div>
          </div>

          {players.map((player, i) => (
            <div
              key={player.name}
              className="grid grid-cols-5 gap-4 px-6 py-5 transition-colors duration-300 hover:bg-white/[0.02]"
              style={{ borderBottom: i < players.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}
            >
              {/* Name */}
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xl">{player.flag}</span>
                <span
                  className="font-bold text-sm truncate"
                  style={{ color: player.highlight ? '#d4a017' : 'white' }}
                >
                  {player.name}
                  {player.highlight && <span className="ml-1 text-xs">★</span>}
                </span>
              </div>

              {/* Runs bar */}
              <div className="flex items-center">
                <div className="w-full">
                  <CompareBar value={player[format].runs} max={maxRuns} highlight={player.highlight} />
                </div>
              </div>

              {/* Average */}
              <div className="flex items-center">
                <div className="w-full">
                  <CompareBar value={player[format].avg} max={maxAvg} highlight={player.highlight} />
                </div>
              </div>

              {/* Strike Rate */}
              <div className="flex items-center">
                <div className="w-full">
                  <CompareBar value={player[format].sr} max={maxSR} highlight={player.highlight} />
                </div>
              </div>

              {/* 100s */}
              <div className="flex items-center">
                <span
                  className="text-lg font-black"
                  style={{ color: player.highlight ? '#d4a017' : 'rgba(255,255,255,0.7)' }}
                >
                  {player[format].hundreds}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-xs text-gray-500 mt-4">
          * All stats as of 2025. Career totals may vary by source.
        </p>
      </div>
    </section>
  );
}
