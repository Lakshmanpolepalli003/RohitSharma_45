import React from 'react';
import { newsItems } from '../data/data';
import { useScrollReveal } from '../hooks/useScrollReveal';

const TAG_COLORS = {
  Achievement: { bg: 'rgba(212,160,23,0.15)', color: '#d4a017', border: 'rgba(212,160,23,0.3)' },
  Record: { bg: 'rgba(96,165,250,0.15)', color: '#60a5fa', border: 'rgba(96,165,250,0.3)' },
  Award: { bg: 'rgba(167,139,250,0.15)', color: '#a78bfa', border: 'rgba(167,139,250,0.3)' },
  Career: { bg: 'rgba(52,211,153,0.15)', color: '#34d399', border: 'rgba(52,211,153,0.3)' },
};

const NEWS_IMAGES = [
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=80',
  'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=500&q=80',
  'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500&q=80',
  'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500&q=80',
];

function NewsCard({ item, index }) {
  const [ref, visible] = useScrollReveal(0.12);
  const tc = TAG_COLORS[item.tag] || TAG_COLORS.Achievement;
  const [imgError, setImgError] = React.useState(false);

  return (
    <div
      ref={ref}
      className="group rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 hover:scale-[1.02]"
      style={{
        background: 'linear-gradient(135deg, #0d1427, #111a32)',
        border: '1px solid rgba(212,160,23,0.1)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${index * 100}ms`,
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: '180px' }}>
        {!imgError ? (
          <img
            src={NEWS_IMAGES[index % NEWS_IMAGES.length]}
            alt={item.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-110"
            style={{ filter: 'brightness(0.65) saturate(1.1)' }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ background: '#0d1427' }}>
            <span className="text-5xl">📰</span>
          </div>
        )}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(6,11,24,0.9) 0%, transparent 60%)' }} />
        <div
          className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold"
          style={{ background: tc.bg, border: `1px solid ${tc.border}`, color: tc.color }}
        >
          {item.tag}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="text-xs font-medium mb-2" style={{ color: '#d4a017' }}>📅 {item.date}</div>
        <h3 className="font-black text-white text-base mb-2 leading-tight line-clamp-2 group-hover:text-yellow-400 transition-colors duration-300">
          {item.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 mb-4">{item.desc}</p>

        <div
          className="flex items-center gap-1 text-xs font-semibold transition-all duration-300 group-hover:gap-2"
          style={{ color: '#d4a017' }}
        >
          <span>Read more</span>
          <span>→</span>
        </div>
      </div>
    </div>
  );
}

export default function LatestNews() {
  const [headerRef, headerVisible] = useScrollReveal(0.2);

  return (
    <section id="news" className="py-24 relative" style={{ background: 'linear-gradient(180deg, #0d1427 0%, #0a0f1e 100%)' }}>
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16">
        <div
          ref={headerRef}
          className="text-center mb-16 transition-all duration-700"
          style={{ opacity: headerVisible ? 1 : 0, transform: headerVisible ? 'translateY(0)' : 'translateY(30px)' }}
        >
          <p className="section-label">UPDATES</p>
          <h2 className="section-title">
            LATEST <span className="gold">NEWS</span>
          </h2>
          <div className="section-divider" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newsItems.map((item, index) => (
            <NewsCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
