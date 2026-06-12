import React, { useState, useRef, useEffect } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const highlights = [
  {
    title: '264* – The Greatest ODI Innings Ever',
    desc: "Rohit Sharma's world record 264 vs Sri Lanka at Eden Gardens, Kolkata, 2014.",
    duration: '20:10',
    views: '45M',
    thumb: 'https://tse2.mm.bing.net/th/id/OIP.EDQYUe_fjwuVNX0VcGI-hgHaEZ?cb=thfc1falcon2&rs=1&pid=ImgDetMain&o=7&rm=3',
    tag: 'WORLD RECORD',
    youtubeUrl:
      'https://res.cloudinary.com/dqafy8egy/video/upload/v1781094076/World_Record_264_Runs_by_Rohit_Sharma_India_vs_Sri_Lanka_4th_Odi_2014_Full_Highlights_qqw2g2.mp4',
  },
  {
    title: '5 Centuries in 2019 World Cup – All Highlights',
    desc: 'All 5 centuries Rohit scored in the ICC Cricket World Cup 2019 – a tournament record.',
    duration: '4:35',
    views: '38M',
    thumb: 'https://i.pinimg.com/originals/12/b5/f0/12b5f0589a6491a09bd93bb61533f85b.jpg',
    tag: 'WORLD CUP',
    youtubeUrl:
      'https://res.cloudinary.com/dqafy8egy/video/upload/v1781156270/Rohit_Sharma_-_Top_Run-Scorer_ICC_Cricket_World_Cup_2019_Best_Bits_1_fl1zua.mp4',
  },
  {
    title: 'T20 World Cup 2024 – India Champions',
    desc: "India win the T20 World Cup 2024 under Rohit's captaincy. An emotional final in Barbados.",
    duration: '14:30',
    views: '62M',
    thumb: 'https://c.ndtvimg.com/2024-06/e3d6su2o_india-afp_625x300_30_June_24.jpg?im=FaceCrop,algorithm=dnn,width=1200,height=675',
    tag: 'T20 WC 2024',
    youtubeUrl:
      'https://res.cloudinary.com/dqafy8egy/video/upload/v1781096352/Invincible_IND_Ace_SA_Lift_2nd_Title_India_Vs_South_Africa_T20_World_Cup_Final_Highlights_INDvsSA_uxtom7.mp4',
  },
  {
    title: '121 – Highest T20I Score vs Afghanistan',
    desc: "Rohit's record-breaking 121 off 68 balls in the T20I series at Bengaluru, 2024.",
    duration: '11:22',
    views: '29M',
    thumb: 'https://assets.khelnow.com/news/uploads/2025/12/Rohit-Sharma-ODI-cricket.jpg',
    tag: 'T20I RECORD',
    youtubeUrl: 'https://res.cloudinary.com/dqafy8egy/video/upload/v1781152254/Rohit_Sharma_121_68_vs_Afghanistan_T20_Masterclass_India_vs_Afghanistan_2024_Highlights_rhpymi.mp4',
  },
  {
    title: 'ICC Champions Trophy Champion',
    desc: 'Champions Trophy title Rohit won as captain of India',
    duration: '17:50',
    views: '20M',
    thumb: 'https://tse4.mm.bing.net/th/id/OIP.ZoiarTzhdlWrp5MgEFyF4gHaEK?cb=thfc1falcon2&rs=1&pid=ImgDetMain&o=7&rm=3',
    tag: 'Champions Trophy',
    youtubeUrl: 'https://res.cloudinary.com/dqafy8egy/video/upload/v1781155652/IND_vs_NZ_Final_ICC_Champions_Trophy_2025_Highlights_INDvsNZ_a92njf.mp4',
  },
  {
    title: 'Asia Cup Champion 2023',
    desc: "Led by Rohit Sharma, India dominated the tournament and defeated Sri Lanka by 10 wickets in the final to lift their eighth Asia Cup title.",
    duration: '11:10',
    views: '55M',
    thumb: 'https://images.firstpost.com/wp-content/uploads/2023/09/India-Asia-Cup-2023-champions-AP-640.jpg',
    tag: 'Asia Cup 2023',
    youtubeUrl: 'https://res.cloudinary.com/dqafy8egy/video/upload/v1781156769/Super11_Asia_Cup_2023_Final_India_vs_Sri_Lanka_Highlights_f8nq7w.mp4',
  },
];

function VideoCard({ item, index }) {
  const [ref, visible] = useScrollReveal(0.1);
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const containerRef = useRef(null);
  const videoRef = useRef(null);

  // Monitor fullscreen change events to sync our state
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(
        !!document.fullscreenElement &&
          document.fullscreenElement === containerRef.current
      );
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  const isMp4 =
    item.youtubeUrl.includes('.mp4') || item.youtubeUrl.includes('cloudinary');

  const getYoutubeEmbedUrl = (url) => {
    try {
      const urlObj = new URL(url);
      let videoId = '';
      if (urlObj.hostname.includes('youtube.com')) {
        videoId = urlObj.searchParams.get('v');
      } else if (urlObj.hostname.includes('youtu.be')) {
        videoId = urlObj.pathname.slice(1);
      }
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&enablejsapi=1`;
      }
    } catch (e) {
      console.error('Invalid URL', url);
    }
    return url;
  };

  const handleFullscreen = () => {
    const elem = containerRef.current;
    if (!elem) return;
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
      elem.msRequestFullscreen();
    }
  };

  const exitFullscreen = () => {
    if (document.fullscreenElement) {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
      }
    }
  };

  const handleBack = (e) => {
    if (e) e.stopPropagation();
    exitFullscreen();
    setIsPlaying(false);
  };

  return (
    <div
      ref={ref}
      className={`group rounded-2xl overflow-hidden transition-all duration-700 ${
        !isPlaying ? 'cursor-pointer hover:scale-[1.02]' : ''
      }`}
      style={{
        background: 'linear-gradient(135deg, #0d1427, #111a32)',
        border: '1px solid rgba(212,160,23,0.1)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${index * 80}ms`,
      }}
      onClick={() => {
        if (!isPlaying) {
          setIsPlaying(true);
        }
      }}
      onMouseEnter={() => {
        if (!isPlaying) setHovered(true);
      }}
      onMouseLeave={() => {
        if (!isPlaying) setHovered(false);
      }}
    >
      {/* Thumbnail / Video Player Container */}
      <div
        ref={containerRef}
        className="relative overflow-hidden w-full bg-black"
        style={{
          height: isPlaying && !isFullscreen ? '200px' : isFullscreen ? '100%' : '200px',
        }}
        onClick={(e) => {
          if (isPlaying) {
            e.stopPropagation();
          }
        }}
      >
        {!isPlaying ? (
          <>
            {!imgError ? (
              <img
                src={item.thumb}
                alt={item.title}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover transition-transform duration-600"
                style={{
                  transform: hovered ? 'scale(1.08)' : 'scale(1)',
                  filter: 'brightness(0.6) saturate(1.1)',
                }}
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center"
                style={{ background: '#0d1427' }}
              >
                <span className="text-5xl">🎬</span>
              </div>
            )}

            {/* Dark overlay */}
            <div
              className="absolute inset-0 transition-opacity duration-400"
              style={{
                background:
                  'linear-gradient(to top, rgba(6,11,24,0.9) 0%, rgba(6,11,24,0.3) 100%)',
                opacity: hovered ? 0.95 : 0.7,
              }}
            />

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="rounded-full flex items-center justify-center transition-all duration-400"
                style={{
                  width: hovered ? '60px' : '52px',
                  height: hovered ? '60px' : '52px',
                  background: hovered
                    ? 'rgba(212,160,23,0.95)'
                    : 'rgba(212,160,23,0.8)',
                  boxShadow: hovered ? '0 0 30px rgba(212,160,23,0.5)' : 'none',
                }}
              >
                <svg
                  className="w-6 h-6 ml-1"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  style={{ color: '#060b18' }}
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

            {/* Duration badge */}
            <div
              className="absolute bottom-3 right-3 px-2 py-0.5 rounded text-xs font-bold"
              style={{ background: 'rgba(0,0,0,0.8)', color: 'white' }}
            >
              {item.duration}
            </div>

            {/* Tag */}
            <div
              className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-black tracking-wider"
              style={{ background: 'rgba(212,160,23,0.9)', color: '#060b18' }}
            >
              {item.tag}
            </div>
          </>
        ) : (
          <>
            {/* Custom Back button in the top-left corner */}
            <button
              onClick={handleBack}
              className="absolute top-3 left-3 z-30 p-2 rounded-full transition-all duration-300 hover:scale-105 hover:bg-yellow-500 hover:text-black flex items-center justify-center text-white"
              style={{
                background: 'rgba(6, 11, 24, 0.85)',
                border: '1px solid rgba(212, 160, 23, 0.4)',
              }}
              title="Go Back"
            >
              <svg
                className="w-4 h-4 mr-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
            </button>

            {/* Custom Fullscreen button in the top-right corner */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleFullscreen();
              }}
              className="absolute top-3 right-3 z-30 p-2 rounded-full transition-all duration-300 hover:scale-105 hover:bg-yellow-500 hover:text-black flex items-center justify-center text-white"
              style={{
                background: 'rgba(6, 11, 24, 0.85)',
                border: '1px solid rgba(212, 160, 23, 0.4)',
              }}
              title="Fullscreen"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 8V4m0 0h4M4 4l5 5m11-5h-4m4 0v4m0-4l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                />
              </svg>
            </button>

            {isMp4 ? (
              <video
                ref={videoRef}
                src={item.youtubeUrl}
                autoPlay
                controls
                playsInline
                onEnded={() => setIsPlaying(false)}
                className="w-full h-full object-contain"
              />
            ) : (
              <iframe
                src={getYoutubeEmbedUrl(item.youtubeUrl)}
                title={item.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            )}
          </>
        )}
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-bold text-white text-base mb-2 leading-tight line-clamp-2 group-hover:text-yellow-400 transition-colors duration-300">
          {item.title}
        </h3>
        <p className="text-gray-400 text-xs leading-relaxed mb-3 line-clamp-2">
          {item.desc}
        </p>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">👁 {item.views} views</span>
          <span className="w-1 h-1 rounded-full bg-gray-600" />
          <a
            href={item.youtubeUrl}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsPlaying(true);
            }}
            className="text-xs font-semibold hover:text-yellow-300 transition-colors"
            style={{ color: '#d4a017' }}
          >
            ▶ Watch Video
          </a>
        </div>
      </div>
    </div>  
  );
}

export default function VideoHighlights() {
  const [headerRef, headerVisible] = useScrollReveal(0.2);

  return (
    <section
      id="videos"
      className="py-24 relative"
      style={{
        background: 'linear-gradient(180deg, #0d1427 0%, #0a0f1e 100%)',
      }}
    >
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16">
        <div
          ref={headerRef}
          className="text-center mb-16 transition-all duration-700"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? 'translateY(0)' : 'translateY(30px)',
          }}
        >
          <p className="section-label">WATCH</p>
          <h2 className="section-title">
            VIDEO <span className="gold">HIGHLIGHTS</span>
          </h2>
          <div className="section-divider" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item, index) => (
            <VideoCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}