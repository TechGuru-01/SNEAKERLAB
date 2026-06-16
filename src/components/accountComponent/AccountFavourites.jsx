/**
 * AccountFavourites Component
 * 
 * Renders the saved wishlist favourites. Connects and lists custom grails list,
 * supporting quick purchase pipelines and removal updates.
 */

import React from "react";
import { Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { PRODUCTS } from "../../data";
import { formatCurrency } from "../../includes/formatters";

export const AccountFavourites = ({
  user,
  addToCart,
  toggleWishlist,
  setFilters,
  setActivePage,
  navigateToPdp,
}) => {
  const favouritedProducts = PRODUCTS.filter(p => user.wishlist.includes(p.id));

  return (
    <motion.div
      key="favourites-tab"
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-lg font-syne font-bold text-white mb-2 uppercase tracking-wide">
          My Wishlist Favourites
        </h2>
        <p className="text-xs text-brand-lightgrey/60 font-mono">
          Curate your wishlist grails. Items saved for direct launch tracking.
        </p>
      </div>

      {favouritedProducts.length === 0 ? (
        <div className="border border-brand-grey/20 p-12 text-center text-brand-lightgrey/50 font-mono text-xs">
          <p className="mb-4 uppercase tracking-widest">You have saved zero wishlist grails inside this account.</p>
          <button
            onClick={() => {
              setFilters(prev => ({ ...prev, category: "all" }));
              setActivePage("collections");
            }}
            className="bg-brand-accent text-white px-6 py-2.5 hover:bg-white hover:text-black transition-all cursor-pointer font-bold"
          >
            EXPLORE RELEASES
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {favouritedProducts.map((product) => (
            <div key={product.id} className="border border-brand-grey/25 bg-brand-black/20 p-4 font-mono text-xs flex flex-col justify-between">
              
              <div className="flex gap-4 items-start text-left mb-4">
                <div 
                  className="w-16 h-16 border border-brand-grey/20 overflow-hidden cursor-pointer bg-brand-darkest shrink-0"
                  onClick={() => navigateToPdp(product.id)}
                >
                  <img src={product.defaultImage} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <span className="text-[8px] bg-brand-accent/20 border border-brand-accent/40 text-brand-accent px-1.5 py-0.5 font-bold uppercase tracking-widest">
                    {product.category}
                  </span>
                  <h4 
                    onClick={() => navigateToPdp(product.id)}
                    className="font-bold text-white uppercase hover:text-brand-accent transition-colors cursor-pointer text-xs leading-snug mt-2"
                  >
                    {product.name}
                  </h4>
                  <p className="font-extrabold text-[11px] text-brand-lightgrey mt-1">
                    {formatCurrency(product.price)}
                  </p>
                </div>
              </div>

              {/* Action Row */}
              <div className="grid grid-cols-2 gap-2 mt-auto pt-2 border-t border-brand-grey/15">
                <button
                  onClick={() => addToCart(product, product.sizes[3] || 10)}
                  className="bg-white text-black h-8 hover:bg-brand-accent hover:text-white text-[10px] font-bold tracking-widest transition-colors cursor-pointer"
                >
                  QUICK BUY
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className="border border-red-500/20 text-red-400 hover:bg-red-500/10 h-8 text-[10px] font-bold tracking-widest transition-colors cursor-pointer flex items-center justify-center gap-1"
                >
                  <Trash2 size={10} />
                  REMOVE
                </button>
              </div>
              
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};
