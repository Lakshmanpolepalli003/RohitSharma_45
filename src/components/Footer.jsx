import React from 'react';

const navCol1 = ['Home', 'About', 'Career', 'Stats', 'Records'];
const navCol2 = ['Gallery', 'Quotes', 'Contact', 'Video Highlights', 'Achievements'];

export default function Footer() {
  const scrollTo = (section) => {
    const id = section.toLowerCase().replace(/\s+/g, '').replace('–mumbaiin', '');
    const el = document.getElementById(id) || document.getElementById(section.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const NavLink = ({ link }) => (
    <li>
      <button
        onClick={() => scrollTo(link)}
        className="text-sm text-gray-400 hover:text-white transition-colors duration-200 text-left"
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
      >
        {link}
      </button>
    </li>
  );

  return (
    <footer
      className="relative pt-16 pb-8 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0a0f1e 0%, #060b18 100%)',
        borderTop: '1px solid rgba(212,160,23,0.1)',
      }}
    >
      {/* Background number watermark */}
      <div
        className="absolute bottom-0 right-0 font-black select-none pointer-events-none"
        style={{ fontSize: '25rem', color: '#d4a017', opacity: 0.02, lineHeight: 0.8 }}
      >
        45
      </div>

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand column — spans 2 of 4 */}
          <div className="lg:col-span-2">
            <div
              className="text-3xl font-black mb-3"
              style={{ color: '#d4a017', fontFamily: 'Georgia, serif', letterSpacing: '0.12em' }}
            >
              HITMAN
            </div>
            <p className="text-xs font-bold tracking-widest mb-5" style={{ color: 'rgba(212,160,23,0.6)' }}>
              ROHIT SHARMA TRIBUTE
            </p>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-6">
              An unofficial fan tribute website celebrating the life, career, and legacy of India's
              greatest cricket captain, Rohit Gurunath Sharma.
            </p>
          </div>

          {/* Navigation — two columns side by side under one heading, spans 2 of 4 */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-black mb-5 tracking-wider" style={{ color: '#d4a017' }}>
              NAVIGATION
            </h4>
            <div className="grid grid-cols-2 gap-x-8">
              <ul className="space-y-3">
                {navCol1.map((link) => (
                  <NavLink key={link} link={link} />
                ))}
              </ul>
              <ul className="space-y-3">
                {navCol2.map((link) => (
                  <NavLink key={link} link={link} />
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <p className="text-xs text-gray-500 text-center sm:text-left">
            © 2025 Hitman Fan Tribute. All rights reserved. Not affiliated with Rohit Sharma or BCCI.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Made with</span>
            <span className="text-red-500 text-sm">❤️</span>
            <span className="text-xs text-gray-500">for</span>
            <span className="text-sm font-bold" style={{ color: '#d4a017' }}>Ro45</span>
          </div>
        </div>
      </div>
    </footer>
  );
}