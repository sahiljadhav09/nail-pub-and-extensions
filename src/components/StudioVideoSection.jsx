import React from 'react';

const studioVideos = [
  {
    src: '/studio-video.mp4',
    label: 'Certified Studio & Nail Extensions',
  },
  {
    src: '/studio-video-2.mp4',
    label: 'Nail pub and Extensions Showcase',
  },
];

export default function StudioVideoSection() {
  return (
    <section
      aria-label="Studio showcase videos"
      className="bg-[#0B126E] text-white py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Both Studio Videos Side-by-Side (Uncropped Portrait) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 justify-items-center">
            {studioVideos.map((video) => (
              <div
                key={video.src}
                className="w-full max-w-[300px] rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-black"
              >
                <video
                  src={video.src}
                  aria-label={video.label}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="w-full h-auto max-h-[65vh] object-contain block"
                />
              </div>
            ))}
          </div>

          {/* Right: Bold Headline & Outlined Pill Button */}
          <div className="lg:col-span-5 text-center lg:text-left flex flex-col items-center lg:items-start">
            <h2 className="font-display font-black uppercase text-3xl sm:text-5xl md:text-[50px] tracking-tight leading-[1.05] text-white">
              WE DO THINGS DIFFERENTLY HERE.
            </h2>

            <p className="mt-5 max-w-md text-sm sm:text-base text-white/85 leading-relaxed">
              Certified artistry, precision hygiene, and custom nail extensions
              crafted with care at Nail pub and Extensions, Hubballi.
            </p>

            <a
              href="#about"
              className="mt-8 inline-block rounded-full border border-white px-8 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-white hover:bg-white hover:text-[#101B94] transition-all duration-300"
            >
              LEARN MORE
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
