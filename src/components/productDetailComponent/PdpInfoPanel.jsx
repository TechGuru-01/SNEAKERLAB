/**
 * PdpInfoPanel Component
 * 
 * Renders the detail specs, price tag, size grid selection system,
 * shopping bag triggers, and toggleable disclosure tabs for tech details and dispatch logistics.
 */

import React, { useState } from "react";
import { ChevronUp, ChevronDown, Layers } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { formatCurrency } from "../../includes/formatters";

export const PdpInfoPanel = ({
  selectedProduct,
  pdpSelectedSize,
  setPdpSelectedSize,
  addToCart,
  onTriggerNotification,
  toggleWishlist = () => {},
  wishlist = [],
}) => {
  const [techOpen, setTechOpen] = useState(true);
  const [shippingOpen, setShippingOpen] = useState(false);

  return (
    <div className="col-span-12 lg:col-span-4 flex flex-col text-left font-sans">
      
      {/* Header segment copy */}
      <div className="mb-8 border-b border-brand-grey/20 pb-6">
        <span className="font-mono text-[10px] text-brand-accent tracking-widest uppercase block mb-1">
          {selectedProduct.series}
        </span>
        
        <h1 className="text-3xl font-syne font-extrabold text-white mb-2 leading-none uppercase tracking-tighter">
          {selectedProduct.name}
        </h1>
        
        <div className="flex items-baseline gap-3 mt-3">
          <span className="text-xl font-syne font-bold text-white">
            {formatCurrency(selectedProduct.price)}
          </span>
          <span className="font-mono text-[9px] text-brand-lightgrey/40 tracking-wider">
            INCL. DUTIES & TAXES
          </span>
        </div>
      </div>

      {/* Subtitle specifications notes */}
      <div className="mb-10">
        <p className="text-sm text-brand-lightgrey/80 leading-relaxed mb-6 font-sans">
          {selectedProduct.description}
        </p>
        
        <div className="flex items-center gap-2 text-brand-accent font-mono text-[10px] font-semibold tracking-wider">
          <span className="w-1.5 h-1.5 bg-brand-accent animate-pulse"></span>
          <span>HIGH REACTIVITY SYSTEM ACTIVE</span>
        </div>
      </div>

      {/* Selector Size buttons */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-3 text-xs">
          <span className="font-mono font-bold text-brand-white uppercase tracking-wider">
            SELECT SIZE (US)
          </span>
          <button
            onClick={() => onTriggerNotification("Standard US sizing applies. Select 1 size up for a wider fit.")}
            className="text-brand-accent font-mono text-[10px] underline tracking-wide hover:text-white"
          >
            SIZE GUIDE
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 font-mono text-xs">
          {selectedProduct.sizes.map((sz) => (
            <motion.button
              key={sz}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPdpSelectedSize(sz)}
              className={`h-11 border flex items-center justify-center font-bold tracking-wider transition-all duration-200 cursor-pointer ${
                pdpSelectedSize === sz
                  ? "bg-white text-black border-white scale-1"
                  : "text-brand-white border-brand-grey/50 hover:border-brand-accent hover:text-brand-accent"
              }`}
            >
              {sz}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Add to cart / bag controls action stack */}
      <div className="flex flex-col gap-3 mb-10 text-xs font-mono font-bold tracking-wider">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => addToCart(selectedProduct, pdpSelectedSize)}
          className="w-full h-14 bg-white text-black hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-all duration-300 flex items-center justify-center cursor-pointer"
        >
          ADD TO BAG
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => toggleWishlist(selectedProduct)}
          className={`w-full h-14 border transition-all cursor-pointer flex items-center justify-center gap-2 ${
            wishlist.includes(selectedProduct.id)
              ? "border-brand-accent bg-brand-accent/10 text-brand-accent hover:bg-brand-accent/20"
              : "border-white text-white hover:bg-brand-dark/40"
          }`}
        >
          {wishlist.includes(selectedProduct.id) ? "✓ IN FAVOURITES" : "ADD TO FAVOURITES"}
        </motion.button>
      </div>

      {/* SPECIFICATIONS ACCORDIONS */}
      <div className="border-t border-brand-grey/35 font-mono text-xs">
        
        {/* Tab accordion 1 */}
        <div>
          <button
            onClick={() => setTechOpen(!techOpen)}
            className="w-full py-5 flex justify-between items-center text-brand-white hover:text-brand-accent transition-all animate-none"
          >
            <span>TECH & MATERIALS</span>
            {techOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          
          <AnimatePresence initial={false}>
            {techOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="pb-6 text-left text-brand-lightgrey/60 space-y-4 font-sans text-xs">
                  {(selectedProduct.features || []).map((feat, index) => (
                    <div key={index} className="flex gap-3">
                      <Layers size={14} className="text-brand-accent shrink-0 mt-0.5" />
                      <div>
                        <p className="font-mono text-[10px] tracking-widest font-bold text-white uppercase mb-0.5">
                          {feat.title}
                        </p>
                        <p className="leading-relaxed">
                          {feat.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Tab accordion 2 */}
        <div className="border-t border-brand-grey/35">
          <button
            onClick={() => setShippingOpen(!shippingOpen)}
            className="w-full py-5 flex justify-between items-center text-brand-white hover:text-brand-accent transition-all animate-none"
          >
            <span>SHIPPING & RETURNS</span>
            {shippingOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          
          <AnimatePresence initial={false}>
            {shippingOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="pb-6 text-left text-brand-lightgrey/60 space-y-2 leading-relaxed text-xs">
                  <p>• Premium courier air logistics standard on signature lines.</p>
                  <p>• 15-day return threshold with authentic, untorn technical tags.</p>
                  <p>• Secure carbon neutral custom premium boxes with packaging wrap paper.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
};
