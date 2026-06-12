import React, { useEffect, useRef, useState } from 'react';
import { timelineEvents } from '../data/data';

function TimelineNode({ visible }) {
  return (
    <div className="relative flex items-center justify-center flex-shrink-0" style={{ width: '28px', height: '28px' }}>
      <div
        className="rounded-full transition-all duration-500"
        style={{
          width: '28px',
          height: '28px',
          border: `3px solid ${visible ? '#d4a017' : 'rgba(212,160,23,0.3)'}`,
          background: '#0a0f1e',
          boxShadow: visible ? '0 0 0 6px rgba(212,160,23,0.18), 0 0 16px rgba(212,160,23,0.35)' : 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          className="rounded-full transition-all duration-500"
          style={{
            width: '10px',
            height: '10px',
            background: visible ? '#d4a017' : 'rgba(212,160,23,0.4)',
          }}
        />
      </div>
    </div>
  );
}

function TimelineCard({ event, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.unobserve(el); } },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isLeft = event.side === 'left';

  return (
    <div
      ref={ref}
      className="relative flex items-center gap-0 w-full"
      style={{ minHeight: '200px' }}
    >
      {/* Left content area */}
      <div className="flex-1 flex justify-end pr-8">
        {isLeft && (
          <div
            className="w-full max-w-md transition-all duration-700"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(-50px)',
              transitionDelay: '100ms',
            }}
          >
            <TimelineCardContent event={event} />
          </div>
        )}
        {!isLeft && (
          <div
            className="transition-all duration-700 flex items-center"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(-30px)',
              transitionDelay: '200ms',
            }}
          >
            {/* Year badge for left side on right-side cards */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold"
              style={{ background: 'rgba(212,160,23,0.12)', border: '1px solid rgba(212,160,23,0.3)', color: '#d4a017' }}
            >
              <span>{event.icon}</span>
              <span>{event.year}</span>
            </div>
          </div>
        )}
      </div>

      {/* Center node */}
      <div className="flex-shrink-0 z-10">
        <TimelineNode visible={visible} />
      </div>

      {/* Right content area */}
      <div className="flex-1 flex justify-start pl-8">
        {!isLeft && (
          <div
            className="w-full max-w-md transition-all duration-700"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(50px)',
              transitionDelay: '100ms',
            }}
          >
            <TimelineCardContent event={event} />
          </div>
        )}
        {isLeft && (
          <div
            className="transition-all duration-700 flex items-center"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(30px)',
              transitionDelay: '200ms',
            }}
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold"
              style={{ background: 'rgba(212,160,23,0.12)', border: '1px solid rgba(212,160,23,0.3)', color: '#d4a017' }}
            >
              <span>{event.icon}</span>
              <span>{event.year}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function TimelineCardContent({ event }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="glass-card overflow-hidden group spotlight-hover transition-all duration-400 hover:scale-[1.02]"
      style={{
        background: 'linear-gradient(135deg, rgba(13,20,39,0.92), rgba(17,26,50,0.95))',
        border: '1px solid rgba(212,160,23,0.15)',
        borderRadius: '16px',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: '180px' }}>
        {!imgError ? (
          <img
            src={event.image}
            alt={event.imageAlt}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-110"
            style={{ filter: 'brightness(0.75) saturate(1.1)' }}
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center text-6xl"
            style={{ background: 'linear-gradient(135deg, #0d1427, #111a32)' }}
          >
            {event.icon}
          </div>
        )}
        {/* Gold-blue gradient overlay */}
        <div
          className="absolute inset-0 transition-opacity duration-400 group-hover:opacity-80"
          style={{
            background: 'linear-gradient(to top, rgba(6,11,24,0.95) 0%, rgba(6,11,24,0.4) 50%, rgba(10,30,80,0.2) 100%)',
          }}
        />
        {/* Year pill on image */}
        <div className="absolute top-3 left-3">
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black"
            style={{ background: 'rgba(212,160,23,0.9)', color: '#060b18' }}
          >
            <span>{event.icon}</span>
            <span>{event.year}</span>
          </div>
        </div>
        {/* Gold shimmer line on hover */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'linear-gradient(90deg, transparent, #d4a017, transparent)' }}
        />
      </div>

      {/* Text content */}
      <div className="p-5">
        <h3 className="font-black text-white text-lg mb-2 leading-tight">{event.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">{event.desc}</p>
      </div>

      {/* Bottom gold accent bar */}
      <div
        className="h-px mx-5 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'linear-gradient(90deg, #d4a017, rgba(212,160,23,0.2))' }}
      />
    </div>
  );
}

/* Mobile timeline card (single column) */
function MobileTimelineCard({ event, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.unobserve(el); } },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative pl-10">
      {/* Node dot */}
      <div className="absolute left-0 top-5 z-10">
        <div
          className="rounded-full"
          style={{
            width: '20px', height: '20px',
            border: `2px solid ${visible ? '#d4a017' : 'rgba(212,160,23,0.3)'}`,
            background: '#0a0f1e',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: visible ? '0 0 10px rgba(212,160,23,0.4)' : 'none',
          }}
        >
          <div className="w-2 h-2 rounded-full" style={{ background: visible ? '#d4a017' : 'transparent' }} />
        </div>
      </div>
      {/* Line */}
      <div
        className="absolute left-[9px] top-8 bottom-0 w-px"
        style={{ background: 'rgba(212,160,23,0.2)' }}
      />
      <div
        className="transition-all duration-700 pb-8"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateX(0)' : 'translateX(20px)',
          transitionDelay: `${index * 50}ms`,
        }}
      >
        <TimelineCardContent event={event} />
      </div>
    </div>
  );
}

export default function CareerTimeline() {
  const headerRef = useRef(null);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setHeaderVisible(true); },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="career" className="py-24 relative" style={{ background: 'linear-gradient(180deg, #0a0f1e 0%, #0d1427 50%, #0a0f1e 100%)' }}>
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute rounded-full blur-3xl opacity-8"
          style={{ width: '500px', height: '500px', background: '#d4a017', right: '-10%', top: '20%', opacity: 0.05 }}
        />
      </div>

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className="text-center mb-20 transition-all duration-700"
          style={{ opacity: headerVisible ? 1 : 0, transform: headerVisible ? 'translateY(0)' : 'translateY(30px)' }}
        >
          <p className="section-label">JOURNEY</p>
          <h2 className="section-title">
            CAREER <span className="gold">TIMELINE</span>
          </h2>
          <div className="section-divider" />
        </div>

        {/* DESKTOP Timeline */}
        <div className="hidden lg:block relative">
          {/* Vertical center line */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: 'linear-gradient(to bottom, transparent 0%, rgba(212,160,23,0.4) 5%, rgba(212,160,23,0.4) 95%, transparent 100%)' }}
          />

          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <TimelineCard key={index} event={event} index={index} />
            ))}
          </div>
        </div>

        {/* MOBILE Timeline */}
        <div className="lg:hidden relative">
          <div
            className="absolute left-[9px] top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(to bottom, transparent, rgba(212,160,23,0.35), transparent)' }}
          />
          <div className="space-y-0">
            {timelineEvents.map((event, index) => (
              <MobileTimelineCard key={index} event={event} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
