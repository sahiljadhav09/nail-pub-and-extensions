import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import { STUDIO_ADDRESS } from '../utils/whatsapp';

export default function AboutSection() {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <section id="about" className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Large Rounded Nail Art Photo */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl aspect-[4/5] bg-[#101B94]/5">
              <img
                src="/images/nail-1.jpg"
                alt="Signature 3D and custom nail extensions at Nail pub and Extensions"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Right: Editorial Split Copy + Secondary Photo */}
          <div className="lg:col-span-6 flex flex-col justify-between lg:pt-8">
            <div className="max-w-lg">
              <h2 className="font-display font-black uppercase text-3xl sm:text-4xl md:text-[42px] leading-[1.08] tracking-tight text-[#101B94]">
                YOUR{' '}
                <span className="inline-block bg-[#101B94] text-white px-3 py-0.5 leading-tight">
                  DREAM
                </span>
                <br />
                NAILS DO EXIST
              </h2>

              <p className="mt-6 text-sm sm:text-base text-[#101B94]/90 leading-relaxed">
                Nestled in the heart of Hubballi,{' '}
                <strong className="font-bold">Nail pub and Extensions</strong> is a premier
                destination for exquisite nail artistry. We offer a personalized, hygienic,
                and luxurious studio experience—specializing in custom Gel-X, sculptured
                acrylics, bridal sets, and handcrafted press-on nails.
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => setShowDetails((prev) => !prev)}
                  className="rounded-full border border-[#101B94] px-7 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#101B94] hover:bg-[#101B94] hover:text-white transition-all duration-300 cursor-pointer"
                >
                  {showDetails ? 'HIDE STUDIO INFO' : 'ABOUT US'}
                </button>
              </div>

              {showDetails && (
                <div className="mt-5 p-4 rounded-xl border border-[#101B94]/25 bg-[#101B94]/[0.03] text-xs sm:text-sm text-[#101B94] space-y-2">
                  <p className="font-semibold">
                    Why Hubballi loves Nail pub and Extensions:
                  </p>
                  <ul className="list-disc pl-4 space-y-1 text-[#101B94]/85">
                    <li>Medical-grade tool sterilization &amp; cuticle-safe prep</li>
                    <li>Premium HEMA-free builder gels, soft Gel-X &amp; 3D charms</li>
                    <li>Custom-sized press-on sets shipped across India</li>
                  </ul>
                  <p className="flex items-start gap-1.5 pt-1 text-xs font-medium">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{STUDIO_ADDRESS}</span>
                  </p>
                </div>
              )}
            </div>

            {/* Smaller Rounded Photo Underneath */}
            <div className="mt-10 lg:mt-14 max-w-md">
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3] bg-[#101B94]/5">
                <img
                  src="/images/nail-5.jpg"
                  alt="Glossy stiletto and almond nail extensions"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
