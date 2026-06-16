/**
 * Cart Page Component
 * 
 * Manages the shopping cart view. Calculates totals, coordinates items listing,
 * order summary calculations, checkout logic, and accessory recommendations.
 */

import React, { useMemo } from "react";
import { motion } from "motion/react";
import { ShoppingCart } from "lucide-react";
import { calculateSubtotal, calculateTax } from "../../includes/cartHelpers";
import { CartHeader } from "../../components/cartComponent/CartHeader";
import { CartItemsList } from "../../components/cartComponent/CartItemsList";
import { CartSummary } from "../../components/cartComponent/CartSummary";
import { CartRelatedProducts } from "../../components/cartComponent/CartRelatedProducts";

export const Cart = ({
  cart,
  setCart,
  updateCartQty,
  removeCartItem,
  navigateToPdp,
  onTriggerNotification,
  setFilters,
  setActivePage,
  onCheckoutSuccess,
}) => {
  // Leverage modular shared JS functions in /src/includes/
  const cartSubtotal = useMemo(() => {
    return calculateSubtotal(cart);
  }, [cart]);

  const estimatedTax = useMemo(() => {
    return calculateTax(cartSubtotal, 0.08); // 8% tax calculation
  }, [cartSubtotal]);

  return (
    <motion.div
      key="cart"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-7xl mx-auto px-6 md:px-16 py-12 text-left"
    >
      {/* 1. HEADER SECTION */}
      <CartHeader itemCount={cart.length} />

      {cart.length === 0 ? (
        <div className="border border-brand-grey/20 p-20 text-center text-brand-lightgrey/50 font-mono">
          <ShoppingCart className="mx-auto mb-4" size={32} />
          <p className="mb-6">YOUR SNEAKER BAG IS REMAINING ENTIRELY EMPTY.</p>
          <button
            onClick={() => {
              setFilters(prev => ({ ...prev, category: "all" }));
              setActivePage("collections");
            }}
            className="bg-white text-black px-8 py-3 text-xs font-bold tracking-widest hover:bg-brand-accent hover:text-white transition-colors cursor-pointer"
          >
            START SHOPPING
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-12 gap-10 items-start">
          
          {/* 2. MAIN SCROLLABLE SELECTED BAG ITEMS LIST */}
          <CartItemsList
            cart={cart}
            updateCartQty={updateCartQty}
            removeCartItem={removeCartItem}
          />

          {/* 3. LATERAL CHECKOUT CALCULATOR BLOCK */}
          <CartSummary
            cart={cart}
            setCart={setCart}
            cartSubtotal={cartSubtotal}
            estimatedTax={estimatedTax}
            onTriggerNotification={onTriggerNotification}
            onCheckoutSuccess={onCheckoutSuccess}
          />

        </div>
      )}

      {/* 4. RECOMMENDED COMPLEMENT Bento Columns */}
      <CartRelatedProducts
        navigateToPdp={navigateToPdp}
        setFilters={setFilters}
        setActivePage={setActivePage}
        onTriggerNotification={onTriggerNotification}
      />
    </motion.div>
  );
};
