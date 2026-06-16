/**
 * CartSummary Component
 * 
 * Displays the price calculations (subtotal, tax, free shipping, total)
 * and the fast checkout payment forms.
 */

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { formatCurrency } from "../../includes/formatters";

export const CartSummary = ({
  cart,
  setCart,
  cartSubtotal,
  estimatedTax,
  onTriggerNotification,
  onCheckoutSuccess = () => {},
}) => {
  const [checkoutZip, setCheckoutZip] = useState("");
  const [isZipCalculated, setIsZipCalculated] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const shippingCost = isZipCalculated ? 0 : 15;
  const cartTotal = cartSubtotal + estimatedTax + shippingCost;

  const handleZipCalculate = (e) => {
    e.preventDefault();
    if (!checkoutZip.trim()) return;
    setIsZipCalculated(true);
    onTriggerNotification(`Shipping calculator configured for zip code ${checkoutZip}. Free Premium Shipping applied.`);
  };

  const handleCheckoutSubmit = async () => {
    setIsSubmitting(true);
    // Simulate transaction instantly for pure client-side SPA
    setTimeout(() => {
      const randomId = `SL-${Math.floor(100000 + Math.random() * 900000)}`;
      onCheckoutSuccess({
        orderId: randomId,
        subtotal: cartSubtotal,
        tax: estimatedTax,
        shipping: shippingCost,
        total: cartTotal
      });
      onTriggerNotification(`Checkout successful! Premium secure order verified inside client memory base. Order ID: ${randomId}`);
      setCart([]);
      setIsSubmitting(false);
    }, 1200);
  };

  return (
    <aside className="col-span-12 lg:col-span-4 font-sans font-medium text-xs leading-relaxed text-brand-lightgrey/60">
      <div className="bg-brand-darkest p-6 md:p-8 border border-brand-grey/25 sticky top-28">
        
        <h2 className="text-base font-syne font-bold border-b border-brand-grey/25 pb-4 mb-6 uppercase text-white tracking-wide">
          Order Summary
        </h2>
        
        <div className="space-y-4 mb-8 font-serif font-sans">
          <div className="flex justify-between font-mono">
            <span className="text-brand-lightgrey/40 text-[11px] font-bold">SUBTOTAL</span>
            <span className="text-white font-bold">{formatCurrency(cartSubtotal)}</span>
          </div>
          <div className="flex justify-between font-mono">
            <span className="text-brand-lightgrey/40 text-[11px] font-bold">TAX (ESTIMATED)</span>
            <span className="text-white font-bold">{formatCurrency(estimatedTax)}</span>
          </div>

          {/* Technical Shipping zip input panel */}
          <div className="pt-4 border-t border-brand-grey/20">
            <label className="text-[10px] font-mono tracking-widest text-brand-white uppercase block mb-1.5 font-bold">
              Shipping Calculator
            </label>
            <form onSubmit={handleZipCalculate} className="relative font-mono">
              <input
                type="text"
                required
                value={checkoutZip}
                onChange={(e) => setCheckoutZip(e.target.value)}
                placeholder="ZIP CODE"
                className="bg-transparent border-0 border-b border-brand-grey focus:border-brand-accent text-white uppercase text-xs w-full pb-2 outline-none placeholder:text-brand-lightgrey/30"
                style={{ borderRadius: "0px" }}
              />
              <button
                type="submit"
                className="absolute right-0 bottom-2 text-[10px] font-bold tracking-widest text-brand-accent hover:text-white transition-colors cursor-pointer"
              >
                CALCULATE
              </button>
            </form>

            <div className="flex justify-between mt-4 font-mono">
              <span className="text-brand-lightgrey/40 text-[11px] font-bold">SHIPPING</span>
              <span className="text-green-400 font-bold tracking-widest text-[11px]">
                {isZipCalculated ? "FREE" : "CALCULATING"}
              </span>
            </div>
          </div>
        </div>

        {/* Calculated final totals panel */}
        <div className="flex justify-between items-baseline border-t border-brand-accent pt-6 mb-8 font-mono">
          <span className="text-brand-white font-bold tracking-widest text-xs">TOTAL</span>
          <span className="text-2xl md:text-3xl font-syne font-extrabold text-white leading-none">
            {formatCurrency(cartTotal)}
          </span>
        </div>

        {/* Active trigger checkouts */}
        <div className="space-y-3 font-mono font-bold text-xs tracking-wider">
          <button
            onClick={handleCheckoutSubmit}
            disabled={isSubmitting}
            className="w-full bg-white text-black h-14 hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-all duration-300 flex items-center justify-center cursor-pointer group active:scale-98 disabled:opacity-50"
          >
            {isSubmitting ? "PROCESSING..." : "FAST CHECKOUT"}
            <ArrowRight size={14} className="ml-2 group-hover:translate-x-2 transition-transform" />
          </button>
          
          <div className="grid grid-cols-2 gap-3 text-[10px]">
            <button
              onClick={() => onTriggerNotification("Apple Pay integration loaded. Double tap side bounds to execute.")}
              className="flex items-center justify-center border border-brand-grey/40 h-11 hover:bg-brand-dark hover:border-white transition-all cursor-pointer"
            >
              <span className="uppercase text-[9px] font-bold">APPLE PAY</span>
            </button>
            <button
              onClick={() => onTriggerNotification("Google Pay integration loaded. Verification successful for elijahboon986@gmail.com.")}
              className="flex items-center justify-center border border-brand-grey/40 h-11 hover:bg-brand-dark hover:border-white transition-all cursor-pointer"
            >
              <span className="uppercase text-[9px] font-bold">GOOGLE PAY</span>
            </button>
          </div>
        </div>

        <p className="text-[9px] font-mono tracking-widest text-brand-lightgrey/40 text-center uppercase mt-6 block leading-none">
          30-day effortless return policy enabled
        </p>

      </div>
    </aside>
  );
};
