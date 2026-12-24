import React from 'react';
import { claimFirstVisitOfferWhatsApp } from '../utils/whatsapp';

export default function PromoBanner() {
  return (
    <section className="relative bg-[#101B94] text-white">
      {/* Subtle Angled / Chevron SVG Divider from White to Deep Blue */}
      <div className="w-full overflow-hidden bg-white leading-none">
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 md:h-16 block"
          aria-hidden="true"
        >
          <polygon points="0,70 720,0 1440,70" fill="#101B94" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Large Rounded Square Nail Photo */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-2xl aspect-square max-w-lg mx-auto lg:mx-0 border border-white/10">
              <img
                src="/images/nail-4.jpg"
                alt="First visit luxury nail extension set at Nail pub and Extensions"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Right: Bold Headline + Offer Copy + CTA */}
          <div className="lg:col-span-6 max-w-xl">
            <h2 className="font-display font-black uppercase text-3xl sm:text-4xl md:text-[42px] leading-[1.06] tracking-tight text-white">
              NEW TO NAIL PUB AND EXTENSIONS? BOOK A FIRST VISIT SET &amp; GET ₹300 OFF
            </h2>

            <p className="mt-5 text-sm sm:text-base text-white/85 leading-relaxed">
              Your first-time client booking includes a personalized nail consultation
              where we assess your lifestyle, nail goals, and shape preferences to
              recommend the ideal extension system—whether it&apos;s sculptured acrylics,
              soft Gel-X, or a structured builder gel overlay.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={claimFirstVisitOfferWhatsApp}
                className="rounded-full border border-white px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white hover:bg-white hover:text-[#101B94] transition-all duration-300 cursor-pointer"
              >
                CLAIM OFFER ON WHATSAPP
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
