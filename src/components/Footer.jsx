import React from 'react';
import { Instagram, MapPin, Phone, MessageCircle } from 'lucide-react';
import DiamondLogo from './DiamondLogo';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  STUDIO_ADDRESS,
  openWhatsApp,
} from '../utils/whatsapp';

export default function Footer() {
  const handleWhatsApp = () => {
    openWhatsApp(
      "Hi Nail pub and Extensions! I'd like to book an appointment or ask about your nail products."
    );
  };

  return (
    <footer
      id="contact"
      className="bg-[#0B126E] text-white border-t border-white/15 pt-16 pb-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a href="#top" className="inline-flex items-center gap-3">
              <DiamondLogo className="w-9 h-7 text-white" />
              <span className="font-display font-black uppercase text-base tracking-[0.16em]">
                NAIL PUB AND EXTENSIONS
              </span>
            </a>
            <p className="text-sm text-white/80 leading-relaxed max-w-sm">
              Hubballi&apos;s premier nail extension studio &amp; luxury press-on nail
              brand. Crafting bespoke Gel-X, sculptured acrylics, and custom nail art.
            </p>
          </div>

          {/* Studio Address & Phone */}
          <div className="md:col-span-4 space-y-3.5 text-sm">
            <h3 className="font-display font-bold uppercase text-xs tracking-[0.18em] text-white/70">
              VISIT THE STUDIO
            </h3>
            <p className="flex items-start gap-2.5 text-white/90 leading-relaxed">
              <MapPin className="w-4 h-4 shrink-0 mt-1 text-white/80" />
              <span>{STUDIO_ADDRESS}</span>
            </p>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2.5 text-white/90 hover:text-white transition-colors font-semibold"
            >
              <Phone className="w-4 h-4 shrink-0 text-white/80" />
              <span>{PHONE_DISPLAY}</span>
            </a>
          </div>

          {/* Connect / Socials */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display font-bold uppercase text-xs tracking-[0.18em] text-white/70">
              CONNECT WITH US
            </h3>
            <div className="flex flex-col items-start gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-white/90 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>{INSTAGRAM_HANDLE}</span>
              </a>

              <button
                type="button"
                onClick={handleWhatsApp}
                className="inline-flex items-center gap-2 rounded-full border border-white px-6 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-white hover:bg-white hover:text-[#101B94] transition-all duration-300 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WHATSAPP US</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>© 2026 Nail pub and Extensions. All rights reserved.</p>
          <p>Hubballi, Karnataka • Custom Extensions &amp; Press-Ons</p>
        </div>
      </div>
    </footer>
  );
}
