/**
 * ProductList Component
 * 
 * Renders the products grid on the collection catalog page.
 * Implements hover detections, empty search state fallbacks, and brutalist pagination bars.
 */

import React, { useState } from "react";
import { Info, ArrowLeft, ArrowRight } from "lucide-react";
import { ProductCard } from "../ProductCard/ProductCard";

export const ProductList = ({
  filteredProducts,
  navigateToPdp,
  onTriggerNotification,
}) => {
  const [hoveredProductId, setHoveredProductId] = useState(null);

  if (filteredProducts.length === 0) {
    return (
      <section className="flex-grow">
        <div className="border border-brand-grey/20 p-16 text-center text-brand-lightgrey/50 font-mono">
          <Info className="mx-auto mb-3" size={24} />
          NO CORRESPONDING SNEAKERS FOUND. <br />
          TRY LIMITING FILTER SELECTIONS OR SEARCH PARAMETERS.
        </div>
      </section>
    );
  }

  return (
    <section className="flex-grow text-left">
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-12 select-none">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => navigateToPdp(product.id)}
              isHovered={hoveredProductId === product.id}
              onMouseEnter={() => setHoveredProductId(product.id)}
              onMouseLeave={() => setHoveredProductId(null)}
            />
          ))}
        </div>

        {/* Standard Brutalist aesthetic pagination components */}
        <div className="mt-20 border-t border-brand-grey/20 pt-10 flex justify-center items-center gap-12 font-mono text-xs">
          <button 
            onClick={() => onTriggerNotification("Catalog Navigation locked inside Preview boundaries.")}
            className="text-brand-lightgrey hover:text-white cursor-pointer active:scale-95 transition-all"
          >
            <ArrowLeft size={16} />
          </button>
          
          <div className="flex gap-6 items-center">
            <span className="text-white border-b-2 border-brand-accent pb-1 font-bold">01</span>
            <span onClick={() => onTriggerNotification("Simulation sandbox limited to Page 01 catalog indices.")} className="text-brand-lightgrey/50 hover:text-white cursor-pointer transition-colors">02</span>
            <span onClick={() => onTriggerNotification("Simulation sandbox limited to Page 01 catalog indices.")} className="text-brand-lightgrey/50 hover:text-white cursor-pointer transition-colors">03</span>
            <span className="text-brand-lightgrey/40">...</span>
            <span onClick={() => onTriggerNotification("Simulation sandbox limited to Page 01 catalog indices.")} className="text-brand-lightgrey/50 hover:text-white cursor-pointer transition-colors font-bold">12</span>
          </div>
          
          <button 
            onClick={() => onTriggerNotification("Catalog Navigation locked inside Preview boundaries.")}
            className="text-brand-lightgrey hover:text-white cursor-pointer active:scale-95 transition-all"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};
