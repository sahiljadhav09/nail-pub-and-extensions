import React, { useState } from 'react';
import { openWhatsApp } from '../utils/whatsapp';

export default function StudioStorySection() {
  const [showArtists, setShowArtists] = useState(false);

  const handleBookNow = () => {
    openWhatsApp(
      "Hi Nail pub and Extensions! I'd like to book a tailored nail appointment at your Hubballi studio. Please share available slots."
    );
  };

  return (
    <section className="bg-white py-16 md:py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Rounded Photo + Overlapping Blue Line-Art Hand/Brush SVG */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-start">
            <div className="relative w-full max-w-md">
              <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/5] bg-[#101B94]/5">
                <img
                  src="/images/nail-6.jpg"
                  alt="Bridal and custom crystal nail extensions at Nail pub and Extensions"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Minimalist Royal-Blue Line-Art Hand & Polish Brush Illustration */}
              <svg
                viewBox="0 0 180 180"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="hidden sm:block absolute -right-12 bottom-6 w-36 h-36 md:w-44 md:h-44 pointer-events-none"
              >
                {/* Polish Brush */}
                <path
                  d="M118 22L134 28L128 54L114 50L118 22Z"
                  stroke="#101B94"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M121 52L112 88"
                  stroke="#101B94"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M112 88C109 94 103 99 102 103C101 107 106 108 110 104C114 100 115 92 112 88Z"
                  stroke="#101B94"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                {/* Stylized Fingers with Oval Nails */}
                <path
                  d="M36 118L76 80C82 74 91 75 94 82C97 89 94 96 88 102L52 136"
                  stroke="#101B94"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <rect
                  x="67"
                  y="78"
                  width="22"
                  height="11"
                  rx="5.5"
                  transform="rotate(-43 67 78)"
                  stroke="#101B94"
                  strokeWidth="2.3"
                />
                <path
                  d="M52 136L94 96C100 90 109 91 112 98C115 105 112 112 106 118L70 152"
                  stroke="#101B94"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <rect
                  x="85"
                  y="94"
                  width="22"
                  height="11"
                  rx="5.5"
                  transform="rotate(-43 85 94)"
                  stroke="#101B94"
                  strokeWidth="2.3"
                />
                <path
                  d="M72 150L106 118C112 112 121 113 124 120C127 127 124 134 118 140L92 164"
                  stroke="#101B94"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <rect
                  x="98"
                  y="116"
                  width="20"
                  height="10"
                  rx="5"
                  transform="rotate(-43 98 116)"
                  stroke="#101B94"
                  strokeWidth="2.3"
                />
              </svg>
            </div>
          </div>

          {/* Right: Editorial Paragraph & Side-by-Side Pill Buttons */}
          <div className="lg:col-span-6 max-w-lg mx-auto lg:mx-0">
            <p className="text-base sm:text-lg text-[#101B94] leading-relaxed font-medium">
              Respectfully, you&apos;ve never seen nails like this. Our Hubballi
              studio is home to a creative team offering unique and tailored nail
              services—from Gel-X and custom extensions to bridal nail art—here to
              make your nail dreams come true.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleBookNow}
                className="rounded-full border border-[#101B94] px-8 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#101B94] hover:bg-[#101B94] hover:text-white transition-all duration-300 cursor-pointer"
              >
                BOOK NOW
              </button>
              <button
                type="button"
                onClick={() => setShowArtists((prev) => !prev)}
                className="rounded-full border border-[#101B94] px-8 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#101B94] hover:bg-[#101B94] hover:text-white transition-all duration-300 cursor-pointer"
              >
                {showArtists ? 'HIDE ARTISTS' : 'OUR ARTISTS'}
              </button>
            </div>

            {showArtists && (
              <div className="mt-6 p-4 rounded-2xl border border-[#101B94]/25 bg-[#101B94]/[0.03] text-sm text-[#101B94] space-y-1.5">
                <p className="font-display font-bold uppercase text-xs tracking-[0.14em]">
                  HUBBALLI STUDIO ARTISTS
                </p>
                <p className="text-[#101B94]/85 leading-relaxed">
                  Our certified nail technicians specialize in precision cuticle
                  prep, structured builder gel, bridal 3D nail art, and custom-fit
                  extensions tailored to your hand shape.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
