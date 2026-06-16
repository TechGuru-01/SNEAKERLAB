/**
 * DivisionCards Component
 * 
 * Renders the three landing subdivisions (Men, Women, Kids)
 * allowing users to jump directly to specialized pre-filtered product catalogs.
 */

import React from "react";

export const DivisionCards = ({ setFilters, setActivePage }) => {
  return (
    <section className="py-20 md:py-32 bg-brand-black border-t border-brand-grey/20">
      <div className="px-6 md:px-16 max-w-7xl mx-auto">
        <div className="text-center md:text-left mb-16">
          <span className="text-brand-accent text-xs font-mono font-bold tracking-widest uppercase mb-4 block">
            SHOP BY DIVISION
          </span>
          <h2 className="text-3xl md:text-5xl font-syne font-extrabold text-white mb-4 leading-none uppercase tracking-tighter">
            MEN, WOMEN & KIDS
          </h2>
          <p className="text-brand-lightgrey/60 text-sm max-w-xl">
            Discover specialized footwear engineering built with uncompromising focus on modern athletic posture, lightweight materials, and structural custom fittings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* MEN'S COLLECTION CARD */}
          <div 
            onClick={() => {
              setFilters({ category: "all", gender: "men", size: null, colorway: null, maxPrice: 1000, sortBy: "NEWEST FIRST" });
              setActivePage("collections");
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
            className="group relative h-[450px] overflow-hidden border border-brand-grey/15 cursor-pointer bg-brand-darkest hover:border-brand-accent/50 transition-all duration-300"
          >
            <img 
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80" 
              alt="Men's Premium Sneaker Edition" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent flex flex-col justify-end p-8 text-left font-sans">
              <span className="text-[10px] text-brand-accent font-mono font-black tracking-widest mb-1">ELITE PERFORMANCE</span>
              <h3 className="text-2xl font-syne font-bold text-white mb-2 uppercase group-hover:text-brand-accent transition-colors">MEN</h3>
              <p className="text-brand-lightgrey/70 text-xs mb-4 leading-relaxed max-w-xs">
                High-rebound response frames and rigid carbon structures customized for aggressive acceleration.
              </p>
              <button className="text-[9px] font-mono font-bold text-white tracking-widest border-b border-white py-1 w-fit group-hover:border-brand-accent transition-colors group-hover:text-brand-accent uppercase">
                SHOP COLLECTION
              </button>
            </div>
          </div>

          {/* WOMEN'S COLLECTION CARD */}
          <div 
            onClick={() => {
              setFilters({ category: "all", gender: "women", size: null, colorway: null, maxPrice: 1000, sortBy: "NEWEST FIRST" });
              setActivePage("collections");
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
            className="group relative h-[450px] overflow-hidden border border-brand-grey/15 cursor-pointer bg-brand-darkest hover:border-brand-accent/50 transition-all duration-300"
          >
            <img 
              src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&auto=format&fit=crop&q=80" 
              alt="Women's Premium Sneaker Edition" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent flex flex-col justify-end p-8 text-left font-sans">
              <span className="text-[10px] text-brand-accent font-mono font-black tracking-widest mb-1">AESTHETIC SYMMETRY</span>
              <h3 className="text-2xl font-syne font-bold text-white mb-2 uppercase group-hover:text-brand-accent transition-colors">WOMEN</h3>
              <p className="text-brand-lightgrey/70 text-xs mb-4 leading-relaxed max-w-xs">
                Featherlight cushion plates paired with deconstructed overlays and sleek, stylish pastel tones.
              </p>
              <button className="text-[9px] font-mono font-bold text-white tracking-widest border-b border-white py-1 w-fit group-hover:border-brand-accent transition-all group-hover:text-brand-accent uppercase">
                SHOP COLLECTION
              </button>
            </div>
          </div>

          {/* KIDS' COLLECTION CARD */}
          <div 
            onClick={() => {
              setFilters({ category: "all", gender: "kids", size: null, colorway: null, maxPrice: 1000, sortBy: "NEWEST FIRST" });
              setActivePage("collections");
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
            className="group relative h-[450px] overflow-hidden border border-brand-grey/15 cursor-pointer bg-brand-darkest hover:border-brand-accent/50 transition-all duration-300"
          >
            <img 
              src="https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&auto=format&fit=crop&q=80" 
              alt="Kids' Premium Mini Collection" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent flex flex-col justify-end p-8 text-left font-sans">
              <span className="text-[10px] text-brand-accent font-mono font-black tracking-widest mb-1">MINI TECH SERIES</span>
              <h3 className="text-2xl font-syne font-bold text-white mb-2 uppercase group-hover:text-brand-accent transition-colors">KIDS</h3>
              <p className="text-brand-lightgrey/70 text-xs mb-4 leading-relaxed max-w-xs">
                Robust impact-resistant safeguards and quick velcro strap lockups for unlimited playtime ventures.
              </p>
              <button className="text-[9px] font-mono font-bold text-white tracking-widest border-b border-white py-1 w-fit group-hover:border-brand-accent transition-colors group-hover:text-brand-accent uppercase">
                SHOP COLLECTION
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
