/**
 * TrendingGallery Component
 * 
 * Displays a horizontal carousel displaying curated, trending premium sneakers.
 * Implements smooth programmatic scrolling and individual card hover detection events.
 */

import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { ProductCard } from "../ProductCard/ProductCard";

export const TrendingGallery = ({ products, navigateToPdp }) => {
  const [hoveredProductId, setHoveredProductId] = useState(null);
  const trendingSliderRef = useRef(null);

  const scrollTrending = (direction) => {
    if (trendingSliderRef.current) {
      const scrollAmount = 420;
      trendingSliderRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  const trendingIds = ["j1-shattered-backboard", "j1-chicago", "dunk-panda", "nb-9060-rain-cloud", "nb-2002r-protection"];
  const trendingProducts = products.filter(p => trendingIds.includes(p.id));

  return (
    <section className="py-20 md:py-32 bg-brand-black overflow-hidden">
      <div className="px-6 md:px-16 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex justify-between items-end"
        >
          <div className="text-left animate-slide-fade">
            <h2 className="text-2xl md:text-4xl font-syne font-bold uppercase text-white mb-2">
              Trending Now
            </h2>
            <p className="text-brand-lightgrey/60 text-sm">
              Curated selection of the season's most wanted silhouettes.
            </p>
          </div>
          
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollTrending("left")}
              className="w-10 h-10 border border-brand-grey flex items-center justify-center text-white hover:border-brand-accent hover:text-brand-accent transition-colors cursor-pointer"
              title="Scroll Left"
            >
              <ArrowLeft size={16} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollTrending("right")}
              className="w-10 h-10 border border-brand-grey flex items-center justify-center text-white hover:border-brand-accent hover:text-brand-accent transition-colors cursor-pointer"
              title="Scroll Right"
            >
              <ArrowRight size={16} />
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          ref={trendingSliderRef}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex gap-6 overflow-x-auto hide-scrollbar pb-6 scroll-smooth"
        >
          {trendingProducts.map((product) => (
            <div key={product.id} className="flex-none w-[300px] md:w-[360px]">
              <ProductCard
                product={product}
                onClick={() => navigateToPdp(product.id)}
                isHovered={hoveredProductId === product.id}
                onMouseEnter={() => setHoveredProductId(product.id)}
                onMouseLeave={() => setHoveredProductId(null)}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
