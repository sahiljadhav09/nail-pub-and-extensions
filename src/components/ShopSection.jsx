import React, { useState } from 'react';
import { PRODUCT_CATEGORIES, products } from '../data/products';
import { buyProductWhatsApp } from '../utils/whatsapp';

export default function ShopSection() {
  const [activeCategory, setActiveCategory] = useState('ALL');

  const filteredProducts =
    activeCategory === 'ALL'
      ? products
      : products.filter((item) => item.category === activeCategory);

  return (
    <section id="shop" className="bg-white py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display font-black uppercase text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#101B94]">
            SHOP NAIL PRODUCTS
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#101B94]/80">
            Handcrafted reusable press-on sets, studio-grade gel polishes, and
            nourishing cuticle care—available for pickup in Hubballi or pan-India
            delivery.
          </p>
        </div>

        {/* Filter Pill Tabs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
          {PRODUCT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-5 py-2 text-[11px] font-bold uppercase tracking-[0.16em] transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#101B94] border-[#101B94] text-white shadow-sm'
                    : 'bg-white border-[#101B94] text-[#101B94] hover:bg-[#101B94] hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Product Grid: 2 cols mobile, 3-4 cols desktop */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-7">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col justify-between rounded-xl border border-[#101B94]/15 bg-white p-3 sm:p-4 hover:border-[#101B94]/45 hover:shadow-lg transition-all duration-300"
            >
              <div>
                <div className="rounded-xl overflow-hidden aspect-square bg-[#101B94]/5">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="mt-3.5">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-[#101B94]/8 text-[#101B94]">
                    {product.tag}
                  </span>
                  <h3 className="mt-2 font-display font-extrabold text-sm sm:text-base text-[#101B94] leading-snug">
                    {product.name}
                  </h3>
                  <p className="mt-1 font-display font-black text-base sm:text-lg text-[#101B94]">
                    ₹{product.price}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => buyProductWhatsApp(product.name, product.price)}
                className="mt-4 w-full rounded-full border border-[#101B94] px-3 py-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.15em] text-[#101B94] hover:bg-[#101B94] hover:text-white transition-all duration-300 cursor-pointer"
              >
                BUY ON WHATSAPP
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
