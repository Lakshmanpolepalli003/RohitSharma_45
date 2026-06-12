import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const galleryItems = [
  {
    url: 'https://tse2.mm.bing.net/th/id/OIP.WiQIXs4DEc-CzcSInaVZ4QHaEK?cb=thfc1falcon2&w=1920&h=1080&rs=1&pid=ImgDetMain&o=7&rm=3',
    label: 'Cricket Action',
  },
  {
    url: 'https://theindianeye.com/wp-content/uploads/2024/12/Sports-1-1.jpg',
    label: 'Batting Masterclass',
  },
  {
    url: 'https://img-cdn.publive.online/fit-in/1280x960/filters:format(webp)/betbarter/media/media_files/2025/06/29/rohit-sharma-opens-up-on-t20-world-cup-2024-victory-2025-06-29-15-13-34.webp',
    label: 'Victory Celebration',
  },
  {
    url: 'https://images.timesnownews.com/thumb/msid-151314936,thumbsize-67248,width-1280,height-720,resizemode-75/151314936.jpg',
    label: 'World Cup Trophy',
  },
  {
    url: 'https://resize.indiatvnews.com/en/resize/newbucket/1200_-/2022/07/rohit-sharma-india-t20i-team-1-1657445213.jpg',
    label: 'Team India',
  },
  {
    url: 'https://res.cloudinary.com/dqafy8egy/image/upload/v1781160552/ChatGPT_Image_Jun_11_2026_12_18_38_PM_kfenfx.png',
    label: 'Cricket Stadium',
  },
];

function GalleryItem({ item, index }) {
  const [ref, visible] = useScrollReveal(0.1);
  const [hover, setHover] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-2xl cursor-pointer"
      style={{
        height: '280px',
        width: '100%',
        background: 'linear-gradient(135deg, #0d1427, #111a32)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'scale(1)' : 'scale(0.95)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
        transitionDelay: `${index * 80}ms`,
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {!imgError ? (
        <img
          src={item.url}
          alt={item.label}
          onError={() => setImgError(true)}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: hover ? 'scale(1.08)' : 'scale(1)',
            transition: 'transform 0.7s ease',
            filter: 'brightness(0.75) saturate(1.15)',
          }}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-5xl">🏏</span>
        </div>
      )}

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-400"
        style={{
          background: 'linear-gradient(to top, rgba(6,11,24,0.85) 0%, transparent 60%)',
          opacity: hover ? 1 : 0.7,
        }}
      />

      {/* Gold border glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl transition-opacity duration-400 pointer-events-none"
        style={{
          border: '2px solid rgba(212,160,23,0.5)',
          opacity: hover ? 1 : 0,
          boxShadow: 'inset 0 0 30px rgba(212,160,23,0.1), 0 0 30px rgba(212,160,23,0.2)',
        }}
      />

      {/* Label */}
      <div
        className="absolute bottom-0 left-0 right-0 p-4 transition-all duration-400"
        style={{
          transform: hover ? 'translateY(0)' : 'translateY(10px)',
          opacity: hover ? 1 : 0,
        }}
      >
        <span className="text-white font-semibold text-sm">{item.label}</span>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [headerRef, headerVisible] = useScrollReveal(0.2);

  return (
    <section id="gallery" className="py-24 relative" style={{ background: '#0a0f1e' }}>
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute rounded-full blur-3xl"
          style={{ width: '400px', height: '400px', background: '#1e3a8a', left: '-5%', top: '20%', opacity: 0.08 }}
        />
      </div>

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className="text-center mb-16 transition-all duration-700"
          style={{ opacity: headerVisible ? 1 : 0, transform: headerVisible ? 'translateY(0)' : 'translateY(30px)' }}
        >
          <p className="section-label">VISUALS</p>
          <h2 className="section-title">
            MOMENTS IN <span className="gold">TIME</span>
          </h2>
          <div className="section-divider" />
        </div>

        {/* Uniform 3-column grid — no featured card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryItems.map((item, index) => (
            <GalleryItem key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}