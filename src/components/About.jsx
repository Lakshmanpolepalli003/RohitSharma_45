import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  User,
  Crown,
  CalendarDays,
  MapPin,
  Ruler,  
  ShieldCheck,
  Dumbbell,
  Trophy
} from "lucide-react";

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="icon-badge flex-shrink-0">
        <span className="text-base">{icon}</span>
      </div>
      <div>
        <div className="text-xs text-gray-500 font-medium mb-0.5">{label}</div>
        <div className="text-sm font-semibold text-white leading-snug">{value}</div>
      </div>
    </div>
  );
}

function StoryCard({ title, children, delay = 0 }) {
  const [ref, visible] = useScrollReveal(0.15);
  return (
    <div
      ref={ref}
      className="card-dark p-7 rounded-2xl transition-all duration-700"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transitionDelay: `${delay}ms`,
      }}
    >
      <h3 className="text-xl font-black text-white mb-4">{title}</h3>
      {children}
    </div>
  );
}

export default function About() {
  const [headerRef, headerVisible] = useScrollReveal(0.2);
  const [leftRef, leftVisible] = useScrollReveal(0.1);

  return (
    <section id="about" className="py-24 relative" style={{ background: '#0a0f1e' }}>
      {/* Subtle background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute rounded-full blur-3xl opacity-10"
          style={{ width: '400px', height: '400px', background: '#d4a017', top: '10%', left: '-10%' }}
        />
      </div>

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="text-center mb-16 transition-all duration-700"
          style={{ opacity: headerVisible ? 1 : 0, transform: headerVisible ? 'translateY(0)' : 'translateY(30px)' }}
        >
          <p className="section-label">PROFILE</p>
          <h2 className="section-title">
            ABOUT <span className="gold">ROHIT</span>
          </h2>
          <div className="section-divider" />
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-8">

          {/* Left – Personal Information card */}
          <div
            ref={leftRef}
            className="card-dark p-8 rounded-2xl transition-all duration-700"
            style={{ opacity: leftVisible ? 1 : 0, transform: leftVisible ? 'translateX(0)' : 'translateX(-40px)' }}
          >
            <h3 className="text-2xl font-black text-white mb-7">Personal Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
  <InfoItem
    icon={<User className="w-7 h-7 text-yellow-400" />}
    label="Full Name"
    value="Rohit Gurunath Sharma"
  />

  <InfoItem
    icon={<Crown className="w-7 h-7 text-yellow-400" />}
    label="Nickname"
    value="Hitman, Ro, Sharma Ji"
  />

  <InfoItem
    icon={<CalendarDays className="w-7 h-7 text-yellow-400" />}
    label="Date of Birth"
    value="April 30, 1987"
  />

  <InfoItem
    icon={<MapPin className="w-7 h-7 text-yellow-400" />}
    label="Birthplace"
    value="Nagpur, Maharashtra, India"
  />

  <InfoItem
    icon={<Ruler className="w-7 h-7 text-yellow-400" />}
    label="Height"
    value="1.74 m (5 ft 9 in)"
  />

  <InfoItem
    icon={<ShieldCheck className="w-7 h-7 text-yellow-400" />}
    label="Role"
    value="Batsman, Captain"
  />

  <InfoItem
    icon={<Trophy className="w-7 h-7 text-yellow-400" />}
    label="Batting Style"
    value="Right-handed Opener"
  />

  <InfoItem
    icon={<Dumbbell className="w-7 h-7 text-yellow-400" />}
    label="Bowling Style"
    value="Right-arm Off-break"
  />
</div>
          </div>

          {/* Right – Story cards */}
          <div className="flex flex-col gap-6">
            <StoryCard title="Early Life Story" delay={100}>
              <p className="text-gray-400 text-sm leading-relaxed">
                Born in Nagpur, Rohit was raised by his grandparents and uncle due to his father's limited income.
                He joined a cricket camp in Borivali with his uncle's money and was spotted by coach Dinesh Lad,
                who changed his batting stance and transformed him into an opener.
              </p>
            </StoryCard>

            <StoryCard title="Personal Life" delay={200}>
              <p className="text-gray-400 text-sm leading-relaxed">
                Rohit is married to Ritika Sajdeh, a sports manager, since December 2015. They have a daughter
                named Samaira Sharma. He is a passionate animal lover and serves as the brand ambassador for
                WWF India. He is also a devoted football fan and follows Manchester United.
              </p>
            </StoryCard>

            <StoryCard title="Playing Philosophy" delay={300}>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Known for his effortless timing, Rohit plays with a fluency that makes even the hardest shots look
                simple. His ability to switch between gears — from anchor to aggressor — makes him uniquely
                dangerous across all formats.
              </p>
              {/* Skill bars */}
              <div className="space-y-3">
                {[
                  { label: 'Batting Technique', value: 97 },
                  { label: 'Leadership', value: 94 },
                  { label: 'Big Match Performance', value: 98 },
                  { label: 'Power Hitting', value: 96 },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <span className="text-gray-400">{label}</span>
                      <span style={{ color: '#d4a017' }}>{value}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </StoryCard>
          </div>
        </div>
      </div>
    </section>
  );
}
