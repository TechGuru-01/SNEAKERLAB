/**
 * CartHeader Component
 * 
 * Displays the main page title for the shopping cart view, 
 * همراه details on the total count of items in the current cart.
 */

import React from "react";

export const CartHeader = ({ itemCount }) => {
  return (
    <div className="mb-12 border-l-4 border-brand-accent pl-6 text-left">
      <h1 className="text-4xl md:text-6xl font-syne font-extrabold text-white leading-none uppercase tracking-tighter">
        CART
      </h1>
      <p className="font-mono text-[10px] tracking-widest text-brand-lightgrey/50 uppercase font-bold mt-1.5">
        TECHNICAL ARCHIVE // {itemCount < 10 ? `0${itemCount}` : itemCount} ITEMS
      </p>
    </div>
  );
};
