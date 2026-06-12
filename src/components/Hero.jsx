import React, { useEffect, useState } from 'react';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll);
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); };
  }, []);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #060b18 0%, #0a0f1e 50%, #0d1427 100%)' }}
    >
      {/* Ambient background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute rounded-full blur-3xl opacity-20"
          style={{
            width: '600px', height: '600px',
            background: 'radial-gradient(circle, #d4a017 0%, transparent 70%)',
            top: '-100px', right: '-100px',
            transform: `translateY(${scrollY * 0.15}px)`,
          }}
        />
        <div
          className="absolute rounded-full blur-3xl opacity-10"
          style={{
            width: '500px', height: '500px',
            background: 'radial-gradient(circle, #1e3a8a 0%, transparent 70%)',
            bottom: '-80px', left: '-80px',
          }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(rgba(212,160,23,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,160,23,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Scroll indicator – right edge gold bar (matches screenshots) */}
      <div
        className="fixed right-0 top-1/2 z-50 rounded-l-sm"
        style={{ width: '4px', height: '80px', background: '#d4a017', transform: 'translateY(-50%)' }}
      />

      <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-6 lg:px-16 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">

          {/* Left content */}
          <div className={`transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-yellow-600/30 bg-yellow-600/10">
              <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
             <span className="text-yellow-400 text-[10px] md:text-[11px] font-semibold tracking-[0.08em] uppercase">
  Captain • Leader • Legend
</span>
            </div>

            {/* Main heading */}
            <h1 className="font-black uppercase leading-none mb-2" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', letterSpacing: '-0.01em' }}>
              <span className="text-white block">ROHIT</span>
              <span style={{ color: '#d4a017' }} className="block">SHARMA</span>
            </h1>

            {/* Nickname */}
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px flex-1 max-w-12" style={{ background: '#d4a017' }} />
              <span className="text-lg font-bold tracking-widest" style={{ color: '#d4a017' }}>THE HITMAN</span>
              <div className="h-px flex-1 max-w-12" style={{ background: '#d4a017' }} />
            </div>

            <p className="text-gray-300 text-base leading-relaxed mb-10 max-w-lg">
              Born to bat. Built for records. India's greatest opener, a 6-time IPL champion ,
              T20 World Cup winner 2024, and the only man to score three ODI double centuries.
              The Hitman's story is one for the ages.
            </p>

            {/* Stat pills */}
            <div className="flex flex-wrap gap-4 mb-10">
              {[
                { val: '264', label: 'Highest ODI Score' },
                { val: '50', label: 'Total Centuries' },
                { val: '6x', label: 'IPL Champion' },
              ].map(({ val, label }) => (
                <div
                  key={val}
                  className="flex flex-col items-center px-5 py-3 rounded-xl border"
                  style={{ borderColor: 'rgba(212,160,23,0.25)', background: 'rgba(212,160,23,0.06)' }}
                >
                  <span className="text-2xl font-black" style={{ color: '#d4a017' }}>{val}</span>
                  <span className="text-xs text-gray-400 font-medium mt-0.5">{label}</span>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={scrollToAbout}
                className="px-7 py-3 rounded-lg font-bold text-sm tracking-wide transition-all duration-300 hover:scale-105"
                style={{ background: '#d4a017', color: '#060b18', boxShadow: '0 4px 20px rgba(212,160,23,0.35)' }}
              >
                EXPLORE LEGACY
              </button>
              <button
                onClick={() => document.getElementById('stats')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-7 py-3 rounded-lg font-bold text-sm tracking-wide border transition-all duration-300 hover:bg-white/5"
                style={{ borderColor: 'rgba(212,160,23,0.4)', color: '#d4a017' }}
              >
                VIEW STATS
              </button>
            </div>
          </div>

          {/* Right – silhouette/image area */}
          <div
            className={`relative flex items-center justify-center transition-all duration-1200 delay-300 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            {/* Glow ring */}
            <div
              className="absolute rounded-full"
              style={{
                width: '400px', height: '400px',
                background: 'radial-gradient(circle, rgba(212,160,23,0.12) 0%, transparent 70%)',
                border: '1px solid rgba(212,160,23,0.1)',
              }}
            />

            {/* Rohit Sharma image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{ width: '100%', maxWidth: '500px' }}>
              <img
                src="https://thefederal.com/h-upload/2024/07/01/457353-rohit-sharma-t20-wc.jfif"
                alt="Rohit Sharma"
                className="w-full object-cover"
                style={{ height: '420px', filter: 'brightness(0.7) saturate(1.2)' }}
              />
              {/* Overlay gradient */}
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(6,11,24,0.9) 0%, rgba(6,11,24,0.2) 60%, transparent 100%)' }}
              />
              {/* Number 45 watermark */}
              <div
                className="absolute inset-0 flex items-center justify-center font-black opacity-5 select-none"
                style={{ fontSize: '300px', color: '#d4a017', lineHeight: 1 }}
              >
                45
              </div>
              {/* Bottom text */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="text-xs font-semibold tracking-widest mb-1" style={{ color: '#d4a017' }}>JERSEY #45</div>
                <div className="text-2xl font-black text-white">THE HITMAN ERA</div>
              </div>
            </div>

            {/* Floating badge */}
            <div
              className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-bold"
              style={{ background: 'rgba(212,160,23,0.9)', color: '#060b18' }}
            >
              2024 T20 WC CHAMPION
            </div>
          </div>
        </div>
      </div>

      {/* Scroll down arrow */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer animate-bounce"
        onClick={scrollToAbout}
      >
        <span className="text-xs text-gray-500 tracking-widest">SCROLL</span>
        <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
