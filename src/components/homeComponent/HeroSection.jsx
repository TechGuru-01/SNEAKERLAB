/**
 * HeroSection Component
 *
 * Renders the primary landing header screen, complete with a deep ease-out entry,
 * scroll-driven parallax imagery, staggered spring text animations, and navigation triggers.
 */

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export const HeroSection = ({ navigateToPdp, onTriggerNotification }) => {
  // Target container reference to calculate scroll progress relative to this section
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Map scroll progress to subtle physical movements after entry completes
  // As the user scrolls down, the image shifts down slightly and scales up for cinematic depth
  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scaleParallax = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  // Handles the deep, delayed dramatic entrance on reload
  const backgroundEntryVariants = {
    hidden: {
      scale: 1.4, // Starts much closer for a powerful deep-focus reveal
      y: 40,
      opacity: 0,
    },
    visible: {
      scale: 1.05, // Smoothly settles back down to 1.05 to preserve parallax headroom
      y: 0,
      opacity: 0.7,
      transition: {
        delay: 0.3, // Delay added so text elements begin staging before image drop
        duration: 1.8, // Slightly extended duration to emphasize the heavy ease-out curve
        ease: [0.16, 1, 0.3, 1], // Premium brutalist cinematic ease-out curve
      },
    },
  };

  return (
    <section
      ref={containerRef}
      className="relative h-[85vh] md:h-[90vh] w-full flex items-center overflow-hidden bg-brand-darkest"
    >
      {/* Parallax Hero Background Container */}
      <div className="absolute inset-0 z-0 bg-[#0c0c0e]">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={backgroundEntryVariants}
          style={{
            y: yParallax,
            scale: scaleParallax,
          }}
          className="w-full h-full will-change-transform"
        >
          <img
            referrerPolicy="no-referrer"
            src="https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1200&auto=format&fit=crop"
            alt="Air Jordan 1 Chicago High Profile"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/30 to-transparent"></div>
      </div>

      {/* Grid content aligned left for elegant brutalism */}
      <div className="relative z-10 px-6 md:px-16 max-w-7xl mx-auto w-full">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-2xl text-left"
        >
          <motion.span
            variants={itemVariants}
            className="inline-block bg-brand-accent text-white px-3 py-1 text-[10px] font-mono tracking-widest uppercase mb-6 font-bold"
          >
            // HERITAGE CORE SERIES //
          </motion.span>

          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-7xl font-syne font-extrabold text-white mb-6 leading-none tracking-tighter"
          >
            THE CHICAGO <br />
            1985 CHRONICLES
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-brand-lightgrey/80 mb-10 max-w-md font-sans leading-relaxed"
          >
            An absolute icon, re-engineered. Fusing the legendary varsity red
            colorway with uncompromising structural integrity and premium
            full-grain leather architecture.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 font-mono text-xs font-bold tracking-wider"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigateToPdp("architect-01")}
              className="bg-white text-black px-8 py-4 hover:bg-brand-accent hover:text-white transition-all duration-300 cursor-pointer"
            >
              DISCOVER COLLECTION
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                onTriggerNotification(
                  `Lookbook preview module loaded. Full digital manifesto at stores.`,
                );
                navigateToPdp("architect-01");
              }}
              className="border border-white/60 text-white px-8 py-4 hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
            >
              VIEW LOOKBOOK
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Horizontal / Technical Overlay Specs */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-12 right-6 md:right-16 hidden lg:block text-right font-mono text-xs border-r border-brand-accent pr-4"
      >
        <div className="mb-4">
          <span className="block text-[8px] text-brand-lightgrey/50 uppercase tracking-widest">
            Tech Spec 01
          </span>
          <span className="block text-[11px] text-white font-bold tracking-wider uppercase">
            VORTEX CUSHIONING
          </span>
        </div>
        <div>
          <span className="block text-[8px] text-brand-lightgrey/50 uppercase tracking-widest">
            Tech Spec 02
          </span>
          <span className="block text-[11px] text-white font-bold tracking-wider uppercase">
            KINETIC MESH 3.0
          </span>
        </div>
      </motion.div>
    </section>
  );
};
