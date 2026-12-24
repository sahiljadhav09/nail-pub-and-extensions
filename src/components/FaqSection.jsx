import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { faqs } from '../data/faqs';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-[#101B94] text-white py-20 md:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display font-black uppercase text-3xl sm:text-4xl md:text-5xl tracking-tight text-white">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/80">
            Everything you need to know before your visit or press-on order.
          </p>
        </div>

        <div className="divide-y divide-white/20 border-y border-white/20">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-display font-bold uppercase text-sm sm:text-base tracking-wide text-white group-hover:text-white/85 transition-colors">
                    {item.question}
                  </span>
                  <span className="shrink-0 w-8 h-8 rounded-full border border-white/40 flex items-center justify-center group-hover:bg-white group-hover:text-[#101B94] transition-colors">
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3.5 text-sm text-white/85 leading-relaxed pr-10">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
