/**
 * Collections Page Component
 * 
 * Manages the main shoe catalog/browsing interface. Coordinates the sidebar filters,
 * sorting selector, and product collection grid layout.
 */

import React, { useMemo } from "react";
import { motion } from "motion/react";
import { PRODUCTS } from "../../data";
import { filterAndSortProducts } from "../../includes/filters";
import { CollectionHeader } from "../../components/collectionsComponent/CollectionHeader";
import { CollectionSidebar } from "../../components/collectionsComponent/CollectionSidebar";
import { ProductList } from "../../components/collectionsComponent/ProductList";

export const Collections = ({
  filters,
  setFilters,
  searchQuery,
  setSearchQuery,
  navigateToPdp,
  onTriggerNotification,
}) => {
  // Leverage modular shared JS filtration algorithm from the include directory
  const filteredProducts = useMemo(() => {
    return filterAndSortProducts(PRODUCTS, filters, searchQuery);
  }, [filters, searchQuery]);

  return (
    <motion.div
      key="collections"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-7xl mx-auto px-6 md:px-16 py-12"
    >
      {/* 1. COMPONENT CONTENT SUB-DIVISIONS: HEADER INFO PANEL */}
      <CollectionHeader 
        filters={filters} 
        setFilters={setFilters} 
      />

      {/* 2. MAIN LAYOUT GRID SECTION */}
      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* SIDEBAR FOR FILTER SELECTIONS */}
        <CollectionSidebar
          filters={filters}
          setFilters={setFilters}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onTriggerNotification={onTriggerNotification}
        />

        {/* PRODUCTS LIST GRID */}
        <ProductList
          filteredProducts={filteredProducts}
          navigateToPdp={navigateToPdp}
          onTriggerNotification={onTriggerNotification}
        />

      </div>
    </motion.div>
  );
};
