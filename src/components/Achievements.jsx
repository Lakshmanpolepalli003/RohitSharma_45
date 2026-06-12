import React, { useState, useRef } from 'react';
import { achievements } from '../data/data';
import { useScrollReveal } from '../hooks/useScrollReveal';

const INITIAL_COUNT = 5;

function AchievementCard({ item, index }) {
  const [ref, visible] = useScrollReveal(0.15);
  const isICC = item.title.includes('World Cup') || item.title.includes('Champions Trophy');
  const isIPL = item.title.includes('IPL');
  const isRecord = item.role === 'Record';

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-2xl p-5 transition-all duration-700 cursor-default hover:scale-[1.03]"
      style={{
        background: 'linear-gradient(135deg, #0d1427, #111a32)',
        border: `1px solid ${isICC ? 'rgba(212,160,23,0.3)' : isIPL ? 'rgba(30,90,200,0.25)' : 'rgba(212,160,23,0.12)'}`,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.97)',
        transitionDelay: `${index * 60}ms`,
        boxShadow: isICC ? '0 4px 20px rgba(212,160,23,0.08)' : 'none',
      }}
    >
      {/* Background glow */}
      {isICC && (
        <div
          className="absolute -top-4 -right-4 rounded-full opacity-15 blur-xl"
          style={{ width: '80px', height: '80px', background: '#d4a017' }}
        />
      )}

      <div className="flex items-center gap-4">
        <div
          className="text-3xl flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl"
          style={{ background: 'rgba(212,160,23,0.1)' }}
        >
          {item.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div
            className="text-xs font-bold mb-1 tracking-wider"
            style={{ color: isICC ? '#d4a017' : isRecord ? '#60a5fa' : 'rgba(212,160,23,0.7)' }}
          >
            {item.year} · {item.role}
          </div>
          <div className="text-white font-bold text-sm leading-tight">{item.title}</div>
        </div>
      </div>
    </div>
  );
}

function CounterCard({ label, value, icon, index }) {
  const [ref, visible] = useScrollReveal(0.15);
  return (
    <div
      ref={ref}
      className="text-center p-6 rounded-2xl transition-all duration-700"
      style={{
        background: 'linear-gradient(135deg, #0d1427, #111a32)',
        border: '1px solid rgba(212,160,23,0.2)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transitionDelay: `${index * 80}ms`,
      }}
    >
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-4xl font-black mb-1" style={{ color: '#d4a017' }}>{value}</div>
      <div className="text-sm text-gray-400 font-medium">{label}</div>
    </div>
  );
}

export default function Achievements() {
  const [headerRef, headerVisible] = useScrollReveal(0.2);
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef(null);

  const visibleAchievements = expanded ? achievements : achievements.slice(0, INITIAL_COUNT);
  const hasMore = achievements.length > INITIAL_COUNT;

  const handleToggle = () => {
    if (expanded) {
      setExpanded(false);
      // Scroll back to the section top smoothly
      setTimeout(() => {
        sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    } else {
      setExpanded(true);
    }
  };

  const counters = [
    { label: 'ICC Trophies',            value: '4',   icon: '🏆' },
    { label: 'IPL Titles',              value: '6',   icon: '🏏' },
    { label: 'World Records',           value: '15+', icon: '⭐' },
    { label: 'International Centuries', value: '50',  icon: '💯' },
  ];

  return (
    <section
      id="achievements"  
      ref={sectionRef}
      className="py-24 relative"
      style={{ background: '#0a0f1e' }}
    >
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16">

        {/* Header */}
        <div
          ref={headerRef}
          className="text-center mb-16 transition-all duration-700"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? 'translateY(0)' : 'translateY(30px)',
          }}
        >
          <p className="section-label">HONOURS</p>
          <h2 className="section-title">
            MAJOR <span className="gold">ACHIEVEMENTS</span>
          </h2>
          <div className="section-divider" />
        </div>

        {/* Trophy counter row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {counters.map((c, i) => (
            <CounterCard key={c.label} {...c} index={i} />
          ))}
        </div>

        {/* Achievement cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleAchievements.map((item, index) => (
            <AchievementCard
              key={`${item.year}-${item.title}`}
              item={item}
              index={index}
            />
          ))}
        </div>

        {/* Show More / Show Less button */}
        {hasMore && (
          <div className="flex justify-center mt-10">
            <button
              onClick={handleToggle}
              className="px-8 py-3 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 hover:scale-[1.04] active:scale-[0.98]"
              style={{
                background: '#d4a017',
                color: '#060b18',
                boxShadow: '0 4px 24px rgba(212,160,23,0.35)',
              }}
            >
              {expanded ? 'Show Less ▲' : 'Show More ▼'}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}