/**
 * FeaturedCollections Component
 * 
 * Renders the modular, multi-column campaign section dividing
 * Air Jordans, Nike Dunks, and New Balance silos.
 */

import React from "react";
import { motion } from "motion/react";

export const FeaturedCollections = ({ setFilters, setActivePage }) => {
  return (
    <section className="bg-brand-darkest py-20 md:py-32 border-y border-brand-grey/20 overflow-hidden">
      <div className="px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-12 gap-6">
          
          {/* Left Column: Massive block */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-12 md:col-span-7 relative h-[450px] md:h-[600px] overflow-hidden group border border-brand-grey/10"
          >
            <img
              src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=1000&auto=format&fit=crop&q=80"
              alt="AIR JORDAN GRAILS"
              className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:scale-105 group-hover:brightness-75 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8 md:p-12 text-left">
              <h4 className="text-3xl md:text-5xl font-syne font-extrabold text-white leading-none mb-4 tracking-tighter">
                AIR JORDAN<br />THE ARCHIVE
              </h4>
              <button
                onClick={() => {
                  setFilters((prev) => ({ ...prev, category: "jordan", sortBy: "MOST POPULAR" }));
                  setActivePage("collections");
                }}
                className="w-fit border-b-2 border-brand-accent text-white text-[10px] font-mono font-bold tracking-widest pb-1 hover:text-brand-accent transition-colors cursor-pointer"
              >
                SHOP THE JORDANS COLLECTION
              </button>
            </div>
          </motion.div>

          {/* Right Column: Two stacked blocks */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="col-span-12 md:col-span-5 flex flex-col gap-6"
          >
            
            {/* Top Stack: Dunk Wear Card */}
            <div className="h-[215px] md:h-[288px] relative overflow-hidden group bg-brand-dark border border-brand-grey/10">
              <img
                src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&auto=format&fit=crop&q=80"
                alt="NIKE DUNKS"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-black/50 p-6 md:p-8 flex flex-col justify-end text-left">
                <h4 className="text-2xl md:text-3xl font-syne font-bold text-white mb-2 leading-none">NIKE DUNKS</h4>
                <button
                  onClick={() => {
                    setFilters((prev) => ({ ...prev, category: "dunk" }));
                    setActivePage("collections");
                  }}
                  className="text-[9px] font-mono font-semibold tracking-widest text-brand-lightgrey hover:text-brand-accent cursor-pointer transition-colors text-left"
                >
                  EXPLORE BASKETBALL ROOTS
                </button>
              </div>
            </div>

            {/* Bottom Stack: New Balance Card */}
            <div className="h-[215px] md:h-[288px] relative overflow-hidden group bg-brand-dark border border-brand-grey/10">
              <img
                src="https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&auto=format&fit=crop&q=80"
                alt="NEW BALANCE COMFORT"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-black/50 p-6 md:p-8 flex flex-col justify-end text-left">
                <h4 className="text-2xl md:text-3xl font-syne font-bold text-white mb-2 leading-none">NEW BALANCE</h4>
                <button
                  onClick={() => {
                    setFilters((prev) => ({ ...prev, category: "nb" }));
                    setActivePage("collections");
                  }}
                  className="text-[9px] font-mono font-semibold tracking-widest text-brand-lightgrey hover:text-brand-accent cursor-pointer transition-colors text-left"
                >
                  DISCOVER GREY CLASSICS
                </button>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
