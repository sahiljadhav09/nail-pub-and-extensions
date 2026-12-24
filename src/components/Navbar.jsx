import React, { useState } from 'react';
import { Menu, X, Instagram, MessageCircle } from 'lucide-react';
import DiamondLogo from './DiamondLogo';
import { INSTAGRAM_URL, openWhatsApp } from '../utils/whatsapp';

const navLinks = [
  { label: 'SERVICES', href: '#services' },
  { label: 'SHOP PRODUCTS', href: '#shop' },
  { label: 'ABOUT US', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleBookNow = () => {
    openWhatsApp(
      "Hi Nail pub and Extensions! I'd like to book a nail appointment at your Hubballi studio. Please share available slots."
    );
  };

  return (
    <header className="sticky top-0 z-50 bg-[#101B94]/95 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Left: Logo */}
        <a
          href="#top"
          className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
        >
          <DiamondLogo className="w-7 h-6 text-white transition-transform duration-300 group-hover:scale-105" />
          <span className="font-display font-extrabold text-xs sm:text-sm tracking-[0.18em] uppercase whitespace-nowrap">
            NAIL PUB AND EXTENSIONS
          </span>
        </a>

        {/* Center: Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/90 hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-white after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Socials & Book Now */}
        <div className="hidden md:flex items-center gap-3.5 shrink-0">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="p-2 rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={handleBookNow}
            aria-label="WhatsApp"
            className="p-2 rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleBookNow}
            className="rounded-full border border-white px-6 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white hover:bg-white hover:text-[#101B94] transition-all duration-300 cursor-pointer"
          >
            BOOK NOW
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-2 rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0B126E] border-t border-white/15 px-6 py-6 space-y-4">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs font-bold uppercase tracking-[0.18em] text-white/90 hover:text-white py-1.5 border-b border-white/10"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 rounded-full border border-white/30 text-white hover:bg-white hover:text-[#101B94] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleBookNow();
                }}
                aria-label="WhatsApp"
                className="p-2 rounded-full border border-white/30 text-white hover:bg-white hover:text-[#101B94] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                handleBookNow();
              }}
              className="rounded-full border border-white px-6 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white hover:bg-white hover:text-[#101B94] transition-all cursor-pointer"
            >
              BOOK NOW
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
