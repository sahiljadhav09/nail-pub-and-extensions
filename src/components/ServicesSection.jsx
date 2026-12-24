import React, { useState } from 'react';
import { services } from '../data/services';
import { bookServiceWhatsApp } from '../utils/whatsapp';

export default function ServicesSection() {
  const [showAll, setShowAll] = useState(false);

  const visibleServices = showAll
    ? services
    : services.filter((service) => service.featured);

  return (
    <section id="services" className="bg-white pt-10 pb-20 md:pb-24 overflow-hidden">
      {/* Animated Wavy Text Marquee */}
      <div className="w-full overflow-hidden py-4 mb-10 md:mb-14">
        <svg
          viewBox="0 0 1440 150"
          className="w-full h-24 sm:h-32 md:h-36 overflow-visible"
          aria-label="Our Signature Services"
        >
          <defs>
            <path
              id="signatureWavePath"
              d="M -200 85 Q 160 25, 520 85 T 1240 85 T 1960 85 T 2680 85"
              fill="none"
            />
          </defs>
          <text
            fill="#101B94"
            className="font-display font-black uppercase"
            style={{ fontSize: '56px', letterSpacing: '0.06em' }}
          >
            <textPath href="#signatureWavePath" startOffset="0%">
              • OUR SIGNATURE SERVICES • OUR SIGNATURE SERVICES • OUR SIGNATURE SERVICES • OUR SIGNATURE SERVICES •
              <animate
                attributeName="startOffset"
                from="0%"
                to="-50%"
                dur="22s"
                repeatCount="indefinite"
              />
            </textPath>
          </text>
        </svg>
      </div>

      {/* Centered Stacked Services */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <div className="divide-y divide-[#101B94]/30 border-b border-[#101B94]/30">
          {visibleServices.map((service) => (
            <div key={service.id} className="py-10 first:pt-2">
              <h3 className="font-display font-black uppercase text-xl sm:text-2xl tracking-wide text-[#101B94]">
                {service.name}
              </h3>
              <p className="mt-3 text-sm text-[#101B94]/85 leading-relaxed max-w-md mx-auto">
                {service.description}
              </p>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => bookServiceWhatsApp(service.name)}
                  className="rounded-full border border-[#101B94] px-5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#101B94] hover:bg-[#101B94] hover:text-white transition-all duration-300 cursor-pointer"
                >
                  BOOK ON WHATSAPP
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Toggle All 9 Studio Services */}
        <div className="mt-12">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="rounded-full border border-[#101B94] px-8 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#101B94] hover:bg-[#101B94] hover:text-white transition-all duration-300 cursor-pointer"
          >
            {showAll ? 'SHOW FEATURED SERVICES' : `ALL SERVICES (${services.length})`}
          </button>
        </div>
      </div>
    </section>
  );
}
