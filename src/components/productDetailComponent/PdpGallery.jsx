/**
 * PdpGallery Component
 * 
 * Renders the product image gallery grid on the Product Detail Page.
 * Supports thumbnail selectors, fade transitions, and float overlay brand status tags.
 */

import React from "react";
import { motion, AnimatePresence } from "motion/react";

export const PdpGallery = ({
  selectedProduct,
  pdpMainImage,
  setPdpMainImage,
}) => {
  const images = selectedProduct.galleryImages || [selectedProduct.defaultImage];

  return (
    <div className="col-span-12 lg:col-span-8 flex flex-col md:flex-row gap-6">
      
      {/* Vertical slider gallery column */}
      <div className="hidden md:flex flex-col gap-4 w-20 shrink-0 custom-scrollbar overflow-y-auto max-h-[500px]">
        {images.map((imgUrl, idx) => (
          <motion.button
            key={idx}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setPdpMainImage(imgUrl)}
            className={`border aspect-square overflow-hidden bg-brand-dark filter brightness-90 hover:brightness-100 hover:border-brand-accent transition-all duration-300 ${
              pdpMainImage === imgUrl ? "border-brand-accent p-0.5" : "border-brand-grey/40"
            }`}
          >
            <img src={imgUrl} alt="gallery snap" className="w-full h-full object-cover" />
          </motion.button>
        ))}
      </div>

      {/* Main Product frame detailed showcase */}
      <div className="flex-grow bg-brand-darkest aspect-square relative border border-brand-grey/20 max-h-[600px] overflow-hidden">
        
        {/* Status Overlay block floating top-left */}
        <div className="absolute top-6 left-6 z-10 flex flex-col gap-2 font-mono text-[9px] font-bold">
          <span className="bg-brand-accent text-white px-3 py-1 uppercase tracking-widest leading-none">
            {selectedProduct.status || "LIMITED RELEASE"}
          </span>
          <span className="bg-brand-grey/90 text-brand-lightgrey px-3 py-1 uppercase tracking-widest leading-none">
            V.01.24
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.img
            key={pdpMainImage || selectedProduct.defaultImage}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            src={pdpMainImage || selectedProduct.defaultImage}
            alt={selectedProduct.name}
            className="w-full h-full object-cover object-center"
          />
        </AnimatePresence>
      </div>

    </div>
  );
};
