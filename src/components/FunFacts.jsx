import React, { useState } from 'react';
import { funFacts } from '../data/data';
import { useScrollReveal } from '../hooks/useScrollReveal';

function FactCard({ fact, index }) {
  const [ref, visible] = useScrollReveal(0.12);
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      ref={ref}
      className="group rounded-2xl p-6 cursor-pointer transition-all duration-700 hover:scale-[1.03]"
      style={{
        background: 'linear-gradient(135deg, #0d1427, #111a32)',
        border: '1px solid rgba(212,160,23,0.1)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transitionDelay: `${index * 70}ms`,
        boxShadow: 'none',
      }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      {/* Number */}
      <div
        className="text-xs font-black tracking-widest mb-3"
        style={{ color: 'rgba(212,160,23,0.4)' }}
      >
        #{String(index + 1).padStart(2, '0')}
      </div>

      {/* Emoji */}
      <div
        className="text-5xl mb-4 transition-transform duration-500 inline-block"
        style={{ transform: flipped ? 'scale(1.2) rotate(5deg)' : 'scale(1) rotate(0deg)' }}
      >
        {fact.emoji}
      </div>

      {/* Fact text */}
      <p className="text-gray-300 text-sm leading-relaxed">{fact.fact}</p>

      {/* Bottom accent */}
      <div
        className="mt-4 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-400"
        style={{ background: 'linear-gradient(90deg, #d4a017, transparent)' }}
      />
    </div>
  );
}

export default function FunFacts() {
  const [headerRef, headerVisible] = useScrollReveal(0.2);

  return (
    <section id="funfacts" className="py-24 relative" style={{ background: '#0a0f1e' }}>
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute rounded-full blur-3xl" style={{ width: '500px', height: '500px', background: '#d4a017', left: '-5%', bottom: '-5%', opacity: 0.04 }} />
        <div className="absolute rounded-full blur-3xl" style={{ width: '400px', height: '400px', background: '#1e3a8a', right: '-5%', top: '20%', opacity: 0.06 }} />
      </div>

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 relative z-10">
        <div
          ref={headerRef}
          className="text-center mb-16 transition-all duration-700"
          style={{ opacity: headerVisible ? 1 : 0, transform: headerVisible ? 'translateY(0)' : 'translateY(30px)' }}
        >
          <p className="section-label">TRIVIA</p>
          <h2 className="section-title">
            FUN <span className="gold">FACTS</span>
          </h2>
          <div className="section-divider" />
          <p className="text-gray-400 text-sm mt-4 max-w-lg mx-auto">
            Things you probably didn't know about the Hitman – beyond the cricket pitch.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {funFacts.map((fact, index) => (
            <FactCard key={index} fact={fact} index={index} />
          ))}
        </div>

        {/* Jersey number easter egg */}
        <div
          className="mt-12 text-center p-8 rounded-2xl relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(212,160,23,0.06), rgba(13,20,39,0.98))', border: '1px solid rgba(212,160,23,0.15)' }}
        >
          <div
            className="absolute inset-0 flex items-center justify-center font-black select-none pointer-events-none"
            style={{ fontSize: '18rem', color: '#d4a017', opacity: 0.03 }}
          >
            45
          </div>
          <div className="relative z-10">
            <div className="text-6xl mb-3">🏏</div>
            <h3 className="text-xl font-black text-white mb-2">Did You Know?</h3>
            <p className="text-gray-400 text-sm max-w-md mx-auto">
              Rohit Sharma has scored <span style={{ color: '#d4a017' }} className="font-bold">264 runs in a single ODI innings</span> — more
              than what many players score in their entire international careers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
