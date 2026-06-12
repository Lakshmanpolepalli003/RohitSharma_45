import React, { useState, useEffect, useContext, createContext, useRef } from 'react';

// ─── Theme Context ────────────────────────────────────────────────────────────
export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const existing = useContext(ThemeContext);
  // If already inside a ThemeProvider, pass through — prevents double-wrapping
  if (existing) return <>{children}</>;
  return <ThemeProviderInner>{children}</ThemeProviderInner>;
}

function ThemeProviderInner({ children }) {
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem('hitman-theme');
      if (saved !== null) return saved === 'dark';
    } catch {}
    return true;
  });

  useEffect(() => {
    try { localStorage.setItem('hitman-theme', isDark ? 'dark' : 'light'); } catch {}
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggle = () => setIsDark(v => !v);
  return (
    <ThemeContext.Provider value={{ isDark, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  // Graceful fallback — never throws
  return ctx || { isDark: true, toggle: () => {} };
}

// ─── CSS Variables + utility classes ─────────────────────────────────────────
export function ThemeStyles() {
  return (
    <style>{`
      :root {
        --transition-theme: background-color 0.4s ease, color 0.4s ease,
                            border-color 0.4s ease, box-shadow 0.4s ease;
      }

      [data-theme="dark"] {
        --bg:        #060b18;
        --card:      #0d1427;
        --card2:     #111a32;
        --text:      #ffffff;
        --muted:     #9ca3af;
        --accent:    #d4a017;
        --border:    rgba(212,160,23,0.18);
        --navbar-bg: rgba(6,11,24,0.85);
        --shadow:    0 4px 32px rgba(0,0,0,0.5);
      }

      [data-theme="light"] {
        --bg:        #f8f6f1;
        --card:      #ffffff;
        --card2:     #f5f5f5;
        --text:      #111827;
        --muted:     #6b7280;
        --accent:    #d4a017;
        --border:    rgba(212,160,23,0.15);
        --navbar-bg: rgba(248,246,241,0.88);
        --shadow:    0 4px 32px rgba(0,0,0,0.10);
      }

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

      body {
        background: var(--bg);
        color: var(--text);
        transition: var(--transition-theme);
      }

      .theme-bg     { background: var(--bg);   transition: var(--transition-theme); }
      .theme-card   { background: var(--card);  transition: var(--transition-theme); }
      .theme-card2  { background: var(--card2); transition: var(--transition-theme); }
      .theme-text   { color: var(--text);       transition: var(--transition-theme); }
      .theme-muted  { color: var(--muted);      transition: var(--transition-theme); }
      .theme-accent { color: var(--accent); }
      .theme-border { border-color: var(--border); transition: var(--transition-theme); }

      /* Scroll progress */
      #scroll-progress {
        position: fixed;
        top: 0; left: 0;
        height: 3px;
        background: #d4a017;
        z-index: 9999;
        transition: width 0.1s linear;
        pointer-events: none;
        box-shadow: 0 0 8px rgba(212,160,23,0.6);
      }

      /* Navbar */
      .hitman-navbar {
        position: fixed;
        top: 0; left: 0; right: 0;
        z-index: 1000;
        transition: var(--transition-theme), backdrop-filter 0.3s ease;
      }
      .hitman-navbar.scrolled {
        background: var(--navbar-bg) !important;
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        box-shadow: var(--shadow);
      }

      /* Nav link underline animation */
      .nav-link {
        position: relative;
        background: none; border: none; cursor: pointer;
        font-size: 0.875rem; font-weight: 500;
        color: var(--muted);
        padding: 4px 0;
        transition: color 0.2s ease;
        letter-spacing: 0.02em;
      }
      .nav-link::after {
        content: '';
        position: absolute;
        bottom: -2px; left: 0;
        height: 2px; width: 0;
        background: #d4a017;
        transition: width 0.28s cubic-bezier(0.4,0,0.2,1);
        border-radius: 2px;
      }
      .nav-link:hover          { color: var(--text); }
      .nav-link:hover::after,
      .nav-link.active::after  { width: 100%; }
      .nav-link.active         { color: var(--text); }

      /* Theme toggle */
      .theme-toggle {
        background: none; border: none; cursor: pointer;
        color: var(--muted);
        padding: 4px; border-radius: 6px;
        transition: color 0.2s, background 0.2s;
        display: flex; align-items: center; justify-content: center;
      }
      .theme-toggle:hover { color: var(--accent); background: var(--border); }

      /* Mobile menu */
      .mobile-menu {
        overflow: hidden;
        transition: max-height 0.3s ease, opacity 0.3s ease;
        background: var(--navbar-bg);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
      }
      .mobile-menu.open   { max-height: 28rem; opacity: 1; }
      .mobile-menu.closed { max-height: 0;     opacity: 0; }

      .mobile-nav-link {
        background: none; border: none; cursor: pointer;
        text-align: left; width: 100%;
        font-size: 1rem; font-weight: 500;
        color: var(--muted);
        padding: 10px 0;
        transition: color 0.2s, padding-left 0.2s;
        border-bottom: 1px solid var(--border);
      }
      .mobile-nav-link:last-child { border-bottom: none; }
      .mobile-nav-link:hover,
      .mobile-nav-link.active { color: var(--text); padding-left: 8px; }
      .mobile-nav-link.active { color: var(--accent); }

      /* Responsive */
      @media (max-width: 1023px) {
        .desktop-nav { display: none !important; }
        .hamburger-btn { display: flex !important; }
      }
    `}</style>
  );
}

// ─── Scroll Progress Bar ──────────────────────────────────────────────────────
export function ScrollProgressBar() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const update = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop || document.body.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setPct(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <div id="scroll-progress" style={{ width: `${pct}%` }} />;
}

// ─── Navbar (default export — self-contained, no external provider needed) ───
const NAV_LINKS = ['Home', 'About', 'Career', 'Stats', 'Records', 'Gallery', 'Quotes', 'Contact'];

export default function Navbar() {
  return (
    <ThemeProvider>
      <NavbarInner />
    </ThemeProvider>
  );
}

function NavbarInner() {
  const { isDark, toggle } = useTheme();
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActive]  = useState('Home');
  const observerRef = useRef(null);

  // Blur effect on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-detect active section via IntersectionObserver
  useEffect(() => {
    observerRef.current?.disconnect();
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const match = NAV_LINKS.find(l => l.toLowerCase() === entry.target.id);
            if (match) setActive(match);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );
    NAV_LINKS.forEach(link => {
      const el = document.getElementById(link.toLowerCase());
      if (el) observerRef.current.observe(el);
    });
    return () => observerRef.current?.disconnect();
  }, []);

  const scrollTo = (section) => {
    setActive(section);
    setMobileOpen(false);
    document.getElementById(section.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <ThemeStyles />
      <ScrollProgressBar />

      <nav className={`hitman-navbar${scrolled ? ' scrolled' : ''}`}
           style={{ background: scrolled ? undefined : 'transparent' }}>
        <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>

            {/* Logo */}
            <div
              onClick={() => scrollTo('Home')}
              style={{
                fontSize: '1.5rem', fontWeight: 900,
                fontFamily: 'Georgia, serif', letterSpacing: '0.12em',
                color: '#d4a017', cursor: 'pointer', userSelect: 'none',
              }}
            >
              HITMAN
            </div>

            {/* Desktop nav */}
            <div className="desktop-nav"
                 style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
              {NAV_LINKS.map(link => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className={`nav-link${activeSection === link ? ' active' : ''}`}
                >
                  {link}
                </button>
              ))}
              <button className="theme-toggle" onClick={toggle} aria-label="Toggle theme">
                {isDark ? <MoonIcon /> : <SunIcon />}
              </button>
            </div>

            {/* Hamburger */}
            <button
              className="theme-toggle hamburger-btn"
              style={{ display: 'none' }}
              onClick={() => setMobileOpen(v => !v)}
              aria-label="Open menu"
            >
              <HamburgerIcon open={mobileOpen} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`mobile-menu ${mobileOpen ? 'open' : 'closed'}`}>
          <div style={{ padding: '8px 24px 16px' }}>
            {NAV_LINKS.map(link => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className={`mobile-nav-link${activeSection === link ? ' active' : ''}`}
              >
                {link}
              </button>
            ))}
            <button
              className="theme-toggle"
              onClick={toggle}
              style={{ marginTop: 14, padding: '6px 12px', gap: 8, display: 'flex', alignItems: 'center' }}
            >
              {isDark ? <MoonIcon /> : <SunIcon />}
              <span style={{ fontSize: '0.875rem', color: 'var(--muted)' }}>
                {isDark ? 'Dark Mode' : 'Light Mode'}
              </span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}

// ─── Icon components ──────────────────────────────────────────────────────────
function HamburgerIcon({ open }) {
  return (
    <div style={{ width: 24, height: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      {[
        { transform: open ? 'rotate(45deg) translate(0,9px)'  : 'none' },
        { opacity:   open ? 0 : 1 },
        { transform: open ? 'rotate(-45deg) translate(0,-9px)' : 'none' },
      ].map((s, i) => (
        <span key={i} style={{
          display: 'block', height: 2, background: 'currentColor', borderRadius: 2,
          transition: 'transform 0.3s, opacity 0.3s', ...s,
        }} />
      ))}
    </div>
  );
}

function MoonIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1"  x2="12" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22"  y1="4.22"  x2="5.64"  y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1"  y1="12" x2="3"  y2="12"/>
      <line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22"  y1="19.78" x2="5.64"  y2="18.36"/>
      <line x1="18.36" y1="5.64"  x2="19.78" y2="4.22"/>
    </svg>
  );
}

/*
═══════════════════════════════════════════════════════
  USAGE

  Option A — standalone (no provider needed):
    import Navbar from './Navbar';
    <Navbar />   // ThemeProvider is built in

  Option B — share theme with other sections:
    import Navbar, { ThemeProvider, useTheme } from './Navbar';

    export default function App() {
      return (
        <ThemeProvider>        ← single provider at root
          <Navbar />
          <section id="home"  className="theme-bg theme-text"> … </section>
          <section id="about" className="theme-bg theme-text"> … </section>
        </ThemeProvider>
      );
    }

    function AnySection() {
      const { isDark } = useTheme();
      return <div style={{ background: isDark ? '#0d1427' : '#fff' }}>…</div>;
    }

  CSS utility classes (injected globally by ThemeStyles):
    .theme-bg .theme-card .theme-card2 .theme-text .theme-muted .theme-accent .theme-border
═══════════════════════════════════════════════════════
*/