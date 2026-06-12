import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { memorableInnings } from '../data/data';
import { useScrollReveal } from '../hooks/useScrollReveal';

/* ─────────────────────────────────────────────
   Format colour tokens
───────────────────────────────────────────── */
const FORMAT_COLORS = {
  ODI:  { bg: 'rgba(212,160,23,0.15)',  border: 'rgba(212,160,23,0.5)',  text: '#d4a017', glow: 'rgba(212,160,23,0.35)'  },
  Test: { bg: 'rgba(30,90,200,0.15)',   border: 'rgba(30,90,200,0.5)',   text: '#60a5fa', glow: 'rgba(30,90,200,0.35)'   },
  T20I: { bg: 'rgba(34,197,94,0.15)',   border: 'rgba(34,197,94,0.5)',   text: '#4ade80', glow: 'rgba(34,197,94,0.35)'   },
};

/* ─────────────────────────────────────────────
   Scoped CSS injected once
───────────────────────────────────────────── */
const SWIPER_CSS = `
  /* ── Swiper coverflow wrapper ── */
  .innings-swiper {
    padding: 40px 0 56px !important;
    overflow: visible !important;
  }
  .innings-swiper .swiper-wrapper {
    align-items: center;
  }

  /* ── Slide states ── */
  .innings-swiper .swiper-slide {
    transition: opacity 0.5s ease, filter 0.5s ease;
    opacity: 0.45;
    filter: blur(1.5px);
    will-change: transform, opacity, filter;
  }
  .innings-swiper .swiper-slide-active {
    opacity: 1 !important;
    filter: blur(0) !important;
  }
  .innings-swiper .swiper-slide-prev,
  .innings-swiper .swiper-slide-next {
    opacity: 0.65;
    filter: blur(0.5px);
  }

  /* ── Pagination dots ── */
  .innings-swiper .swiper-pagination {
    bottom: 0 !important;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
  .innings-swiper .swiper-pagination-bullet {
    width: 7px;
    height: 7px;
    border-radius: 999px;
    background: rgba(255,255,255,0.18);
    opacity: 1;
    margin: 0 !important;
    transition: background 0.3s ease, width 0.35s ease;
    cursor: pointer;
  }
  .innings-swiper .swiper-pagination-bullet-active {
    background: #d4a017;
    width: 26px;
  }
`;

/* ─────────────────────────────────────────────
   Nav Arrow
───────────────────────────────────────────── */
function NavArrow({ direction, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={direction === 'prev' ? 'Previous innings' : 'Next innings'}
      className="
        flex-shrink-0 flex items-center justify-center
        w-12 h-12 rounded-full
        border border-[rgba(212,160,23,0.3)]
        bg-[rgba(13,20,39,0.9)]
        text-[#d4a017]
        transition-all duration-300
        hover:bg-[rgba(212,160,23,0.18)] hover:border-[#d4a017] hover:scale-110
        active:scale-95
        focus:outline-none focus:ring-2 focus:ring-[#d4a017] focus:ring-offset-2 focus:ring-offset-[#0d1427]
        z-20
      "
      style={{ backdropFilter: 'blur(10px)', boxShadow: '0 0 20px rgba(212,160,23,0.1)' }}
    >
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
   Single innings card
───────────────────────────────────────────── */
function InningsCard({ innings, index }) {
  const [ref, visible] = useScrollReveal(0.1);
  const fc = FORMAT_COLORS[innings.format] || FORMAT_COLORS.ODI;

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-3xl select-none"
      style={{
        background: 'linear-gradient(145deg, #0d1427 0%, #0b1220 60%, #0a0f1e 100%)',
        border: '1px solid rgba(212,160,23,0.14)',
        boxShadow: `0 8px 40px rgba(0,0,0,0.45), 0 0 0 0.5px rgba(212,160,23,0.08)`,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.7s ease ${index * 90}ms, transform 0.7s ease ${index * 90}ms`,
        minHeight: '420px',
      }}
    >
      {/* ── Stadium texture overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Ccircle cx='30' cy='30' r='28' fill='none' stroke='rgba(255,255,255,0.03)' stroke-width='1'/%3E%3Ccircle cx='30' cy='30' r='20' fill='none' stroke='rgba(255,255,255,0.025)' stroke-width='1'/%3E%3Ccircle cx='30' cy='30' r='12' fill='none' stroke='rgba(255,255,255,0.02)' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: '80px 80px',
          opacity: 0.6,
        }}
      />

      {/* ── Giant watermark score ── */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-black leading-none tracking-tighter select-none"
          style={{
            fontSize: 'clamp(7rem, 22vw, 12rem)',
            color: '#d4a017',
            opacity: 0.055,
            userSelect: 'none',
          }}
        >
          {innings.score}
        </span>
      </div>

      {/* ── Top accent bar ── */}
      <div
        className="h-[3px] w-full rounded-t-3xl"
        style={{ background: `linear-gradient(90deg, ${fc.text}, rgba(255,255,255,0.05) 80%)` }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 p-7 flex flex-col h-full" style={{ minHeight: '416px' }}>

        {/* Score + format badge row */}
        <div className="flex items-start justify-between mb-1">
          <div
            className="font-black leading-none tracking-tight"
            style={{ fontSize: 'clamp(3.5rem, 10vw, 5rem)', color: '#d4a017', textShadow: `0 0 40px ${fc.glow}` }}
          >
            {innings.score}
          </div>

          <div
            className="mt-2 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase"
            style={{
              background: fc.bg,
              border: `1px solid ${fc.border}`,
              color: fc.text,
              boxShadow: `0 0 14px ${fc.glow}`,
            }}
          >
            {innings.format}
          </div>
        </div>

        {/* Divider with label */}
        <div className="flex items-center gap-3 mb-5">
          <div className="h-px flex-1" style={{ background: 'rgba(212,160,23,0.15)' }} />
          {innings.label && (
            <span
              className="text-[10px] font-bold tracking-[0.2em] uppercase px-2 py-0.5 rounded"
              style={{ color: '#d4a017', background: 'rgba(212,160,23,0.08)', border: '1px solid rgba(212,160,23,0.2)' }}
            >
              {innings.label}
            </span>
          )}
          <div className="h-px flex-1" style={{ background: 'rgba(212,160,23,0.15)' }} />
        </div>

        {/* Opponent */}
        <div className="font-bold text-white mb-3" style={{ fontSize: '1.15rem', letterSpacing: '-0.01em' }}>
          {innings.opponent}
        </div>

        {/* Venue + year */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-5">
          <span className="flex items-center gap-1.5 text-sm text-gray-400">
            <span style={{ color: fc.text }}>📍</span>
            <span className="truncate max-w-[160px]">{innings.venue}</span>
          </span>
          <span className="w-1 h-1 rounded-full bg-white/20 hidden sm:block" />
          <span className="flex items-center gap-1.5 text-sm" style={{ color: fc.text }}>
            <span>📅</span>
            <span>{innings.year}</span>
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-400 text-sm leading-relaxed mt-auto pt-4 border-t border-white/5">
          {innings.desc}
        </p>
      </div>

      {/* ── Hover inner glow ── */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ boxShadow: `inset 0 0 40px rgba(212,160,23,0.06)` }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────
   Section
───────────────────────────────────────────── */
export default function MemorableInnings() {
  const [headerRef, headerVisible] = useScrollReveal(0.2);
  const swiperRef = useRef(null);

  return (
    <section
      id="innings"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0d1427 0%, #0a0f1e 100%)' }}
    >
      <style>{SWIPER_CSS}</style>

      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute rounded-full blur-3xl" style={{ width: '600px', height: '600px', background: '#d4a017', right: '-10%', top: '10%', opacity: 0.04 }} />
        <div className="absolute rounded-full blur-3xl" style={{ width: '400px', height: '400px', background: '#1e5ac8', left: '-8%', bottom: '10%', opacity: 0.04 }} />
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 lg:px-16 relative z-10">

        {/* ── Section heading ── */}
        <div
          ref={headerRef}
          className="text-center mb-6 transition-all duration-700"
          style={{ opacity: headerVisible ? 1 : 0, transform: headerVisible ? 'translateY(0)' : 'translateY(30px)' }}
        >
          <p className="section-label">MASTERCLASS</p>
          <h2 className="section-title">
            MEMORABLE <span className="gold">INNINGS</span>
          </h2>
          <div className="section-divider" />
        </div>

        {/* ── Carousel row ── */}
        <div
          className="flex items-center gap-3 sm:gap-5"
          onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
          onMouseLeave={() => swiperRef.current?.autoplay?.start()}
        >
          <NavArrow direction="prev" onClick={() => swiperRef.current?.slidePrev()} />

          <div className="flex-1 min-w-0 overflow-hidden">
            <Swiper
              modules={[EffectCoverflow, Autoplay, Navigation, Pagination]}
              onSwiper={(s) => { swiperRef.current = s; }}
              effect="coverflow"
              grabCursor={true}
              centeredSlides={true}
              loop={true}
              speed={650}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              coverflowEffect={{
                rotate: 0,
                stretch: 0,
                depth: 140,
                modifier: 2.2,
                slideShadows: false,
              }}
              pagination={{ clickable: true }}
              breakpoints={{
                0:    { slidesPerView: 1.08, spaceBetween: 16 },
                640:  { slidesPerView: 1.6,  spaceBetween: 24 },
                1024: { slidesPerView: 2.4,  spaceBetween: 32 },
                1280: { slidesPerView: 3,    spaceBetween: 36 },
              }}
              className="innings-swiper w-full"
            >
              {memorableInnings.map((innings, index) => (
                <SwiperSlide key={innings.score + innings.year} className="group">
                  <InningsCard innings={innings} index={index} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <NavArrow direction="next" onClick={() => swiperRef.current?.slideNext()} />
        </div>
      </div>
    </section>
  );
}