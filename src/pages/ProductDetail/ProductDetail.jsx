/**
 * ProductDetail Page Component
 * 
 * Manages the product detail view (PDP). Coordinates breadcrumb paths,
 * interactive media gallery selector, sizing specs layout, active shopping bags, and suggestions.
 */

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { PRODUCTS } from "../../data";
import { PdpBreadcrumbs } from "../../components/productDetailComponent/PdpBreadcrumbs";
import { PdpGallery } from "../../components/productDetailComponent/PdpGallery";
import { PdpInfoPanel } from "../../components/productDetailComponent/PdpInfoPanel";
import { PdpRelatedProducts } from "../../components/productDetailComponent/PdpRelatedProducts";

export const ProductDetail = ({
  selectedProductId,
  navigateToPdp,
  addToCart,
  onTriggerNotification,
  setActivePage,
  setFilters,
  filters,
  toggleWishlist = () => {},
  wishlist = [],
}) => {
  const selectedProduct = PRODUCTS.find(p => p.id === selectedProductId) || PRODUCTS[0];

  // Local interactive states
  const [pdpSelectedSize, setPdpSelectedSize] = useState(9);
  const [pdpMainImage, setPdpMainImage] = useState("");

  // Sync state whenever selected product changes
  useEffect(() => {
    if (selectedProduct) {
      setPdpMainImage(selectedProduct.defaultImage);
      if (selectedProduct.sizes && selectedProduct.sizes.length > 0) {
        setPdpSelectedSize(selectedProduct.sizes[2] || selectedProduct.sizes[0]);
      }
    }
  }, [selectedProductId, selectedProduct]);

  return (
    <motion.div
      key="pdp"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-7xl mx-auto px-6 md:px-16 py-12"
    >
      {/* 1. BREADCRUMBS ROW HIERARCHY */}
      <PdpBreadcrumbs
        productName={selectedProduct.name}
        setActivePage={setActivePage}
        setFilters={setFilters}
      />

      {/* 2. CORE DETAILS LAYOUT GRID */}
      <div className="grid grid-cols-12 gap-6 md:gap-10 items-start text-left">
        
        {/* GALERIE EN VERTICAL SLIDER STRIP CONTAINER */}
        <PdpGallery
          selectedProduct={selectedProduct}
          pdpMainImage={pdpMainImage}
          setPdpMainImage={setPdpMainImage}
        />

        {/* SPECIFICATIONS AND TRANSACTION BUTTONS SIDEBAR PANEL */}
        <PdpInfoPanel
          selectedProduct={selectedProduct}
          pdpSelectedSize={pdpSelectedSize}
          setPdpSelectedSize={setPdpSelectedSize}
          addToCart={addToCart}
          onTriggerNotification={onTriggerNotification}
          toggleWishlist={toggleWishlist}
          wishlist={wishlist}
        />

      </div>

      {/* 3. SUGGESTIONS AND OTHER RECOMMENDED RELEASES BAR */}
      <PdpRelatedProducts
        products={PRODUCTS}
        navigateToPdp={navigateToPdp}
        setFilters={setFilters}
        setActivePage={setActivePage}
      />
    </motion.div>
  );
};
