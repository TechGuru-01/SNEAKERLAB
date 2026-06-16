/**
 * CartItemsList Component
 * 
 * Renders the tabular list of items added to the customer's shopping cart.
 * Supports updating item quantities, displaying custom sizes, and deletion triggers.
 */

import React from "react";
import { Minus, Plus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { formatCurrency } from "../../includes/formatters";

export const CartItemsList = ({ cart, updateCartQty, removeCartItem }) => {
  return (
    <div className="col-span-12 lg:col-span-8 space-y-6">
      <AnimatePresence initial={false}>
        {cart.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100, transition: { duration: 0.3 } }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
            className="grid grid-cols-12 gap-4 md:gap-6 items-center border-b border-brand-grey/15 pb-6 text-left group"
          >
            {/* Product Thumbnail Frame */}
            <div className="col-span-4 md:col-span-3 aspect-square bg-brand-darkest relative overflow-hidden border border-brand-grey/10 group-hover:border-white/10 transition-colors">
              <img
                src={item.product.defaultImage}
                alt={item.product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Technical Product tag marker in image edge */}
              <div className="absolute top-2 left-2 bg-brand-black/90 border border-brand-grey/30 px-2 py-0.5 text-[8px] font-mono tracking-widest text-neutral-300 uppercase">
                {item.product.category}
              </div>
            </div>

            {/* Product details row */}
            <div className="col-span-8 md:col-span-9 flex flex-col md:flex-row md:items-center justify-between gap-4">
              
              <div className="text-left font-mono">
                <h3 className="text-base font-bold text-white uppercase leading-none group-hover:text-brand-accent transition-colors">
                  {item.product.name}
                </h3>
                <p className="text-[10px] text-brand-lightgrey/50 tracking-wider mt-1.5 uppercase font-medium">
                  COLOR: {item.product.colorsStr} / SIZE: US {item.selectedSize}
                </p>

                {/* Action counts: addition subtraction quantity selectors */}
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center border border-brand-grey h-9 hover:border-white transition-colors">
                    <button
                      onClick={() => updateCartQty(item.id, -1)}
                      className="px-3 hover:text-brand-accent cursor-pointer transition-colors"
                    >
                      <Minus size={11} />
                    </button>
                    <span className="px-3 text-[10px] font-bold text-white select-none animate-none">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateCartQty(item.id, 1)}
                      className="px-3 hover:text-brand-accent cursor-pointer transition-colors"
                    >
                      <Plus size={11} />
                    </button>
                  </div>

                  <button
                    onClick={() => removeCartItem(item.id, item.product.name)}
                    className="text-[10px] font-mono hover:text-red-500 active:scale-95 transition-all text-brand-lightgrey/60 underline uppercase tracking-widest cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {/* Price Display */}
              <div className="text-left md:text-right font-syne font-bold font-mono">
                <p className="text-base text-brand-white">
                  {formatCurrency(item.product.price * item.quantity)}
                </p>
                {item.quantity > 1 && (
                  <p className="text-[10px] text-brand-lightgrey/40 font-mono font-medium leading-none mt-1">
                    {formatCurrency(item.product.price)} / item
                  </p>
                )}
              </div>

            </div>

          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
