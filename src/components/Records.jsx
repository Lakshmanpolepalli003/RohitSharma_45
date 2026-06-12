import React, { useRef, useState, useCallback } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { records } from '../data/data';
import { useScrollReveal } from '../hooks/useScrollReveal';

/* ─── Inline Swiper style overrides (scoped to this section) ─── */
const swiperStyles = `
  .records-swiper .swiper-pagination {
    position: static;
    margin-top: 2.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
  .records-swiper .swiper-pagination-bullet {
    width: 8px;
    height: 8px;
    border-radius: 999px;
    background: rgba(255,255,255,0.2);
    opacity: 1;
    transition: background 0.3s ease, width 0.3s ease;
    margin: 0 !important;
    cursor: pointer;
  }
  .records-swiper .swiper-pagination-bullet-active {
    background: #d4a017;
    width: 24px;
  }
`;

function RecordCard({ record, index }) {
  const [ref, visible] = useScrollReveal(0.15);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-2xl p-7 group cursor-default transition-all duration-700 h-full"
      style={{
        background: 'linear-gradient(135deg, #0d1427, #111a32)',
        border: '1px solid rgba(212,160,23,0.12)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${index * 80}ms`,
      }}
    >
      {/* Large faint circle background */}
      <div
        className="absolute -top-6 -right-6 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-400"
        style={{ width: '120px', height: '120px', background: '#d4a017' }}
      />

      {/* Icon badge */}
      <div
        className="inline-flex items-center justify-center mb-5 rounded-xl"
        style={{ width: '48px', height: '48px', background: 'rgba(212,160,23,0.15)', fontSize: '1.4rem' }}
      >
        {record.icon}
      </div>

      {/* Title */}
      <h3 className="font-bold text-white text-lg mb-2 leading-tight">{record.title}</h3>

      {/* Big number */}
      <div
        className="text-5xl font-black mb-3 leading-none"
        style={{ color: '#d4a017' }}
      >
        {record.value}
      </div>

      {/* Description */}
      <p className="text-gray-400 text-sm leading-relaxed">{record.desc}</p>

      {/* Hover bottom bar */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'linear-gradient(90deg, #d4a017, rgba(212,160,23,0.2))' }}
      />
    </div>
  );
}

/* ─── Arrow button ─── */
function NavArrow({ direction, onClick, visible }) {
  return (
    <button
      onClick={onClick}
      aria-label={direction === 'prev' ? 'Previous slide' : 'Next slide'}
      className="
        flex items-center justify-center flex-shrink-0
        w-11 h-11 rounded-full
        border border-[rgba(212,160,23,0.3)]
        bg-[rgba(13,20,39,0.85)]
        text-[#d4a017]
        transition-all duration-300
        hover:bg-[rgba(212,160,23,0.15)]
        hover:border-[rgba(212,160,23,0.7)]
        hover:scale-110
        active:scale-95
        focus:outline-none focus:ring-2 focus:ring-[#d4a017] focus:ring-offset-2 focus:ring-offset-[#0a0f1e]
        sm:opacity-0 sm:group-hover/carousel:opacity-100
        opacity-100
      "
      style={{ backdropFilter: 'blur(8px)' }}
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

export default function Records() {
  const [headerRef, headerVisible] = useScrollReveal(0.2);
  const swiperRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handlePrev = useCallback(() => swiperRef.current?.slidePrev(), []);
  const handleNext = useCallback(() => swiperRef.current?.slideNext(), []);

  return (
    <section
      id="records"
      className="py-24 relative"
      style={{ background: 'linear-gradient(180deg, #0a0f1e 0%, #0d1427 100%)' }}
    >
      {/* Inject scoped Swiper overrides */}
      <style>{swiperStyles}</style>

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute rounded-full blur-3xl"
          style={{ width: '500px', height: '500px', background: '#d4a017', left: '-5%', bottom: '0', opacity: 0.05 }}
        />
      </div>

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 relative z-10">

        {/* Section heading */}
        <div
          ref={headerRef}
          className="text-center mb-16 transition-all duration-700"
          style={{ opacity: headerVisible ? 1 : 0, transform: headerVisible ? 'translateY(0)' : 'translateY(30px)' }}
        >
          <p className="section-label">LEGACY</p>
          <h2 className="section-title">
            WORLD <span className="gold">RECORDS</span>
          </h2>
          <div className="section-divider" />
        </div>

        {/* Carousel wrapper — group/carousel enables CSS-group hover for arrow visibility */}
        <div
          className="relative group/carousel"
          onMouseEnter={() => {
            setIsHovered(true);
            swiperRef.current?.autoplay?.stop();
          }}
          onMouseLeave={() => {
            setIsHovered(false);
            swiperRef.current?.autoplay?.start();
          }}
        >
          {/* Arrow + Swiper row */}
          <div className="flex items-center gap-4">
            <NavArrow direction="prev" onClick={handlePrev} />

            <div className="flex-1 min-w-0 records-swiper">
              <Swiper
                modules={[Autoplay, Navigation, Pagination]}
                onSwiper={(swiper) => { swiperRef.current = swiper; }}
                loop={true}
                speed={600}
                autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: false }}
                pagination={{ clickable: true }}
                breakpoints={{
                  0:   { slidesPerView: 1, spaceBetween: 20 },
                  640: { slidesPerView: 2, spaceBetween: 24 },
                  1024:{ slidesPerView: 3, spaceBetween: 28 },
                }}
                className="w-full"
              >
                {records.map((record, index) => (
                  <SwiperSlide key={record.title} className="h-auto self-stretch">
                    <div className="h-full pb-1">
                      <RecordCard record={record} index={index} />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <NavArrow direction="next" onClick={handleNext} />
          </div>
        </div>
      </div>
    </section>
  );
}  