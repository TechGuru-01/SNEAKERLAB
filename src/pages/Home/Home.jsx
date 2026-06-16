/**
 * Home Page Component
 * 
 * Renders the landing page overview. Coordinates the Hero banner,
 * trending product horizontal carousel, category cards, brand story,
 * and newsletter registration blocks.
 */

import React from "react";
import { motion } from "motion/react";
import { PRODUCTS } from "../../data";
import { HeroSection } from "../../components/homeComponent/HeroSection";
import { TrendingGallery } from "../../components/homeComponent/TrendingGallery";
import { FeaturedCollections } from "../../components/homeComponent/FeaturedCollections";
import { DivisionCards } from "../../components/homeComponent/DivisionCards";
import { BrandStory } from "../../components/homeComponent/BrandStory";
import { Newsletter } from "../../components/homeComponent/Newsletter";

export const Home = ({
  navigateToPdp,
  onTriggerNotification,
  setFilters,
  setActivePage,
}) => {
  return (
    <motion.div
      key="home"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* 1. HERO SECTION */}
      <HeroSection 
        navigateToPdp={navigateToPdp} 
        onTriggerNotification={onTriggerNotification} 
      />

      {/* 2. TRENDING GALLERY INTERACTIVE CAROUSEL */}
      <TrendingGallery 
        products={PRODUCTS} 
        navigateToPdp={navigateToPdp} 
      />

      {/* 3. FEATURED ASYMMETRIC GRID BANNER SHOWCASE */}
      <FeaturedCollections 
        setFilters={setFilters} 
        setActivePage={setActivePage} 
      />

      {/* 4. SHOP BY DIVISION SECTORS */}
      <DivisionCards 
        setFilters={setFilters} 
        setActivePage={setActivePage} 
      />

      {/* 5. BRAND STORY EDITORIAL LAYOUT */}
      <BrandStory 
        onTriggerNotification={onTriggerNotification} 
      />

      {/* 6. EMAIL ACCESS NEWSLETTER ROUTE */}
      <Newsletter 
        onTriggerNotification={onTriggerNotification} 
      />
    </motion.div>
  );
};
