import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import DiamondLogo from './DiamondLogo';
import { openWhatsApp } from '../utils/whatsapp';

export default function HeroSection() {
  const [paused, setPaused] = useState(false);

  const handleBookNow = () => {
    openWhatsApp(
      "Hi Nail pub and Extensions! I'd like to book an appointment for nail extensions. Please share available slots."
    );
  };

  // 16 radiating sunburst beams
  const rays = Array.from({ length: 16 }, (_, idx) => idx * (360 / 16));

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#1421A8] via-[#101B94] to-[#0B126E] text-white min-h-[88vh] flex items-center justify-center py-20 md:py-28"
    >
      {/* Subtle Radial Sunburst Rays */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 left-1/2 w-[190vmax] h-[190vmax] opacity-40 animate-sunburst ${
          paused ? 'animate-sunburst-paused' : ''
        }`}
      >
        <svg viewBox="0 0 1000 1000" className="w-full h-full">
          {rays.map((angle) => (
            <path
              key={angle}
              d="M500 500 L455 0 L545 0 Z"
              fill="#0B126E"
              transform={`rotate(${angle} 500 500)`}
            />
          ))}
        </svg>
      </div>

      {/* Radial soft vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(11,18,110,0.6)_100%)]"
      />

      {/* Floating Nail Art Collage — Left */}
      <div className="hidden md:block absolute left-0 lg:left-4 top-16 lg:top-20 w-44 lg:w-64 aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-white/10 animate-float-slow">
        <img
          src="/images/nail-1.jpg"
          alt="Custom artistic nail extensions"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Floating Nail Art Collage — Bottom Left */}
      <div className="hidden lg:block absolute left-12 xl:left-20 bottom-8 w-40 xl:w-48 aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-white/10 animate-float-delayed">
        <img
          src="/images/nail-3.jpg"
          alt="Bold colorful nail art set"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Floating Nail Art Collage — Right */}
      <div className="hidden md:block absolute right-0 lg:right-6 top-28 lg:top-32 w-44 lg:w-64 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/10 animate-float-delayed">
        <img
          src="/images/nail-6.jpg"
          alt="Crystal and chrome luxury nail extensions"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Center Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center flex flex-col items-center">
        <DiamondLogo className="w-16 h-13 md:w-20 md:h-16 text-white mb-6" />

        <h1 className="font-display font-black uppercase text-3xl sm:text-5xl md:text-6xl tracking-tight leading-[1.03] text-white">
          NAIL PUB AND EXTENSIONS
        </h1>

        <p className="mt-3 font-display font-bold uppercase text-xs sm:text-sm md:text-base tracking-[0.24em] text-white/90">
          HUBBALLI&apos;S PREMIER NAIL EXTENSION STUDIO
        </p>

        <p className="mt-5 max-w-lg text-sm sm:text-base text-white/85 leading-relaxed">
          Bespoke Gel-X extensions, sculptured acrylics, 3D nail art, and handcrafted
          reusable press-on sets tailored to your style in Hubballi, Karnataka.
        </p>

        {/* Stacked Outlined Pill Buttons */}
        <div className="mt-8 flex flex-col items-center gap-3.5 w-full max-w-[230px]">
          <a
            href="#services"
            className="w-full text-center rounded-full border border-white px-6 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-white hover:bg-white hover:text-[#101B94] transition-all duration-300"
          >
            VIEW SERVICES
          </a>
          <button
            type="button"
            onClick={handleBookNow}
            className="w-full text-center rounded-full border border-white px-6 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-white hover:bg-white hover:text-[#101B94] transition-all duration-300 cursor-pointer"
          >
            BOOK NOW
          </button>
        </div>

        {/* Mobile Collage Strip */}
        <div className="mt-10 grid grid-cols-3 gap-3 md:hidden w-full max-w-sm">
          <div className="aspect-square rounded-xl overflow-hidden shadow-lg border border-white/15">
            <img
              src="/images/nail-1.jpg"
              alt="Nail art preview 1"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-square rounded-xl overflow-hidden shadow-lg border border-white/15">
            <img
              src="/images/nail-3.jpg"
              alt="Nail art preview 2"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-square rounded-xl overflow-hidden shadow-lg border border-white/15">
            <img
              src="/images/nail-6.jpg"
              alt="Nail art preview 3"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Sunburst animation toggle button (matching reference screenshot) */}
      <button
        type="button"
        onClick={() => setPaused((prev) => !prev)}
        aria-label={paused ? 'Play background animation' : 'Pause background animation'}
        className="absolute bottom-5 right-5 z-20 w-9 h-9 rounded-full bg-black/35 hover:bg-black/55 border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
      >
        {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
      </button>
    </section>
  );
}
