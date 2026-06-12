import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { FaInstagram, FaFacebookF, FaXTwitter } from 'react-icons/fa6';
import { MdEmail, MdLocationOn } from 'react-icons/md';
import toast, { Toaster } from 'react-hot-toast';

const socials = [
  {
    icon: FaInstagram,
    name: 'Instagram',
    handle: '@rohitsharma45',
    color: '#e1306c',
    bg: 'rgba(225,48,108,0.12)',
    border: 'rgba(225,48,108,0.25)',
    link: 'https://www.instagram.com/rohitsharma45',
  },
  {
    icon: FaXTwitter,
    name: 'X (Twitter)',
    handle: '@ImRo45',
    color: '#1d9bf0',
    bg: 'rgba(29,155,240,0.12)',
    border: 'rgba(29,155,240,0.25)',
    link: 'https://twitter.com/ImRo45',
  },
  {
    icon: FaFacebookF,
    name: 'Facebook',
    handle: 'Rohit Sharma Official',
    color: '#1877f2',
    bg: 'rgba(24,119,242,0.12)',
    border: 'rgba(24,119,242,0.25)',
    link: 'https://www.facebook.com/RohitSharmaOfficialPage/',
  },
];

function ExternalLinkIcon() {
  return (
    <svg
      className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors duration-300 flex-shrink-0"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
      />
    </svg>
  );
}

export default function FanZone() {
  const [headerRef, headerVisible] = useScrollReveal(0.2);
  const [leftRef, leftVisible] = useScrollReveal(0.1);
  const [rightRef, rightVisible] = useScrollReveal(0.1);

  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSendMessage = () => {
    if (!name.trim() || !message.trim()) {
      toast.error('Please fill all fields.');
      return;
    }
    toast.success('Message sent successfully!');
    setName('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="py-24 relative"
      style={{ background: 'linear-gradient(180deg, #0d1427 0%, #0a0f1e 100%)' }}
    >
      {/* Toast container */}
      <Toaster
        position="top-right"
        toastOptions={{
          success: {
            style: {
              background: '#22c55e',
              color: '#fff',
              borderRadius: '12px',
            },
          },
          error: {
            style: {
              background: '#ef4444',
              color: '#fff',
              borderRadius: '12px',
            },
          },
          duration: 3000,
        }}
      />

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute rounded-full blur-3xl"
          style={{
            width: '500px',
            height: '500px',
            background: '#d4a017',
            left: '-5%',
            top: '20%',
            opacity: 0.05,
          }}
        />
      </div>

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-16 relative z-10">

        {/* Header */}
        <div
          ref={headerRef}
          className="text-center mb-16 transition-all duration-700"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? 'translateY(0)' : 'translateY(30px)',
          }}
        >
          <p className="section-label">CONNECT</p>
          <h2 className="section-title">
            FOLLOW THE <span className="gold">HITMAN</span>
          </h2>
          <div className="section-divider" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Left – Social Media card */}
          <div
            ref={leftRef}
            className="rounded-2xl p-8 transition-all duration-700"
            style={{
              background: 'linear-gradient(135deg, #0d1427, #111a32)',
              border: '1px solid rgba(255,255,255,0.06)',
              opacity: leftVisible ? 1 : 0,
              transform: leftVisible ? 'translateX(0)' : 'translateX(-40px)',
            }}
          >
            <h3 className="text-2xl font-black text-white mb-7">Social Media</h3>
            <div className="space-y-3">
              {socials.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-row group flex items-center gap-4"
                    style={{ textDecoration: 'none' }}
                  >
                    {/* Icon */}
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: social.bg,
                        border: `1px solid ${social.border}`,
                      }}
                    >
                      <IconComponent
                        style={{ color: social.color, fontSize: '20px' }}
                      />
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <div className="text-white font-bold text-sm">{social.name}</div>
                      <div className="text-gray-400 text-xs">{social.handle}</div>
                    </div>

                    {/* External link icon */}
                    <ExternalLinkIcon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right – Get in Touch card */}
          <div
            ref={rightRef}
            className="rounded-2xl p-8 transition-all duration-700"
            style={{
              background: 'linear-gradient(135deg, #0d1427, #111a32)',
              border: '1px solid rgba(255,255,255,0.06)',
              opacity: rightVisible ? 1 : 0,
              transform: rightVisible ? 'translateX(0)' : 'translateX(40px)',
            }}
          >
            <h3 className="text-2xl font-black text-white mb-7">Get in Touch</h3>

            {/* Info items */}
            <div className="space-y-5 mb-6">
              <div className="flex items-start gap-4">
                <div className="icon-badge flex-shrink-0">
                  <MdEmail style={{ color: '#d4a017', fontSize: '20px' }} />
                </div>
                <div>
                  <div className="text-white font-bold text-base mb-0.5">Official Website</div>
                  <div className="text-gray-400 text-sm">
                    This is an unofficial fan tribute website dedicated to Rohit Sharma.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="icon-badge flex-shrink-0">
                  <MdLocationOn style={{ color: '#d4a017', fontSize: '20px' }} />
                </div>
                <div>
                  <div className="text-white font-bold text-base mb-0.5">Based In</div>
                  <div className="text-gray-400 text-sm">Mumbai, Maharashtra, India</div>
                </div>
              </div>
            </div>

            {/* Disclaimer box */}
            <div
              className="p-5 rounded-xl text-sm leading-relaxed"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.06)',
                color: 'rgba(255,255,255,0.55)',
              }}
            >
              This website is created by a Fan for fans. All content is for educational and tribute
              purposes. Rohit Sharma is a registered trademark of his respective management.
            </div>

            {/* Fan message section */}
            <div className="mt-6">
              <h4 className="text-base font-bold text-white mb-4">Leave a Fan Message</h4>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none text-white placeholder-gray-500 transition-all duration-300 focus:border-yellow-600/50"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'white',
                  }}
                />
                <textarea
                  placeholder="Your message for Rohit..."
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none text-white placeholder-gray-500 resize-none transition-all duration-300 focus:border-yellow-600/50"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'white',
                  }}
                />
                <button
                  onClick={handleSendMessage}
                  className="w-full py-3 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                  style={{
                    background: '#d4a017',
                    color: '#060b18',
                    boxShadow: '0 4px 20px rgba(212,160,23,0.3)',
                  }}
                >
                  SEND MESSAGE
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}