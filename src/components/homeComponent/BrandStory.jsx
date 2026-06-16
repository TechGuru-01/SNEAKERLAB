/**
 * BrandStory Component
 * 
 * Displays the Sneaker Lab brand manifesto and design/crafting philosophy section.
 */

import React from "react";
import { ArrowRight } from "lucide-react";

export const BrandStory = ({ onTriggerNotification }) => {
  return (
    <section className="py-20 md:py-32 px-6 md:px-16 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-12 gap-8 md:gap-16 items-center">
        
        {/* Left block information */}
        <div className="col-span-12 lg:col-span-5 order-2 lg:order-1 text-left">
          <span className="text-brand-accent text-xs font-mono font-bold tracking-widest uppercase mb-4 block">
            OUR DNA
          </span>
          <h2 className="text-3xl md:text-5xl font-syne font-extrabold text-white mb-6 leading-tight tracking-tighter">
            CRAFTING THE FUTURE
          </h2>
          <p className="text-base text-brand-lightgrey/80 mb-6 leading-relaxed font-sans">
            Born at the intersection of high-fashion and technical performance, SNEAKER LAB is more than a boutique. We are a sanctuary for footwear enthusiasts who demand uncompromising quality and radical design.
          </p>
          <p className="text-sm text-brand-lightgrey/60 mb-8 leading-relaxed font-sans opacity-90">
            Every silhouette in our collection undergoes a rigorous selection process. We partner with visionaries who push the boundaries of materials, ergonomics, and aesthetic expression to deliver products that don't just walk the street—they define it.
          </p>
          
          <button
            onClick={() => {
              onTriggerNotification(`Manifesto is bound inside our upcoming print publication. Stay signed inside drops.`);
            }}
            className="inline-flex items-center gap-2 text-white hover:text-brand-accent transition-colors font-mono text-xs font-bold tracking-widest cursor-pointer group uppercase"
          >
            READ THE MANIFESTO 
            <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        {/* Right block artwork drawing */}
        <div className="col-span-12 lg:col-span-7 order-1 lg:order-2 relative">
          <div className="relative p-6 md:p-12">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6u_k7OohnLiRQb2_P0iG_aEmENFEzwahjDizE3MmkiB5eZPfg4n5mM7EuWjkWr6zMnNc5GFf_Z28bN8PdufW7Fy8-tseZrlEAOQon_O8RA_jcNc7-PcDuVpZZqh5dQ_cM5ohSnsaCe7st4AEBEKq_NbKNvzdUWq9t_27Ak98pFfCmoXR23BIRL4FD-vkpt2vf9U2DPjeMN-4F7bd92pKvv7Vf9tudHqoV_GymmdIeKFsDnDfxn9ja9yTIPemcufrPUpe_wKCZLiBB"
              alt="Artisanal drawing craft"
              className="w-full h-auto grayscale filter border border-brand-grey relative z-10 hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute top-0 right-0 w-3/4 h-3/4 bg-brand-accent opacity-10 transform translate-x-4 -translate-y-4"></div>
          </div>
        </div>

      </div>
    </section>
  );
};
