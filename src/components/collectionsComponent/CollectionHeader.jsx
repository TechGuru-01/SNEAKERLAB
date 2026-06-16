/**
 * CollectionHeader Component
 * 
 * Renders the title and catalog description of the collection grid, 
 * along with the sort dropdown selectors.
 */

import React from "react";

export const CollectionHeader = ({ filters, setFilters }) => {
  return (
    <div className="mb-16 flex flex-col md:flex-row justify-between md:items-end gap-6 text-left">
      <div className="max-w-xl">
        <h1 className="text-3xl md:text-5xl font-syne font-extrabold text-white mb-4 leading-none uppercase tracking-tighter">
          THE GRAIL CATALOG
        </h1>
        <p className="text-sm text-brand-lightgrey/60 leading-relaxed">
          The absolute peak of sneaker culture. Discover premium Air Jordans, classic Nike Dunks, and legendary New Balance retro silhouettes.
        </p>
      </div>

      {/* Sort options select */}
      <div className="flex items-center gap-3 font-mono text-xs font-semibold shrink-0">
        <span className="text-brand-lightgrey/40 uppercase">SORT BY:</span>
        <select
          value={filters.sortBy}
          onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value }))}
          className="bg-transparent border-b border-brand-grey text-brand-white focus:border-brand-accent py-2 outline-none font-bold pr-4 cursor-pointer text-xs"
        >
          <option className="bg-brand-black" value="NEWEST FIRST">NEWEST FIRST</option>
          <option className="bg-brand-black" value="PRICE: LOW TO HIGH">PRICE: LOW TO HIGH</option>
          <option className="bg-brand-black" value="PRICE: HIGH TO LOW">PRICE: HIGH TO LOW</option>
          <option className="bg-brand-black" value="MOST POPULAR">MOST POPULAR</option>
        </select>
      </div>
    </div>
  );
};
