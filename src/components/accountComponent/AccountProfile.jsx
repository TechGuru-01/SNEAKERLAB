/**
 * AccountProfile Component
 * 
 * Renders the Client Identity Record overview, showing member level,
 * order count stats, wishlist counters, and detailed configuration parameters.
 */

import React from "react";
import { Award, Package, Heart } from "lucide-react";
import { motion } from "motion/react";

export const AccountProfile = ({ user }) => {
  return (
    <motion.div
      key="profile-tab"
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className="space-y-8"
    >
      <div>
        <h2 className="text-lg font-syne font-bold text-white mb-2 uppercase tracking-wide">
          Client Identity Record
        </h2>
        <p className="text-xs text-brand-lightgrey/60 leading-relaxed font-mono">
          Overview of credentials and membership status. Locked in Secure Preview environment.
        </p>
      </div>

      {/* Grid stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="border border-brand-grey/20 p-5 bg-brand-black/40 font-mono">
          <Award className="text-brand-accent mb-2" size={20} />
          <span className="block text-[9px] text-brand-lightgrey/40 uppercase tracking-widest mb-1">MEMBER STATUS</span>
          <span className="block text-[11px] text-white font-extrabold uppercase tracking-wide">ELITE LEVEL 4</span>
        </div>
        <div className="border border-brand-grey/20 p-5 bg-brand-black/40 font-mono">
          <Package className="text-brand-accent mb-2" size={20} />
          <span className="block text-[9px] text-brand-lightgrey/40 uppercase tracking-widest mb-1">TOTAL ORDERS</span>
          <span className="block text-[11px] text-white font-extrabold tracking-wide">{user.orders.length} ACTIVE</span>
        </div>
        <div className="border border-brand-grey/20 p-5 bg-brand-black/40 font-mono">
          <Heart className="text-brand-accent mb-2" size={20} />
          <span className="block text-[9px] text-brand-lightgrey/40 uppercase tracking-widest mb-1">FAVOURITES</span>
          <span className="block text-[11px] text-white font-extrabold tracking-wide">{user.wishlist.length} SNEAKERS</span>
        </div>
      </div>

      {/* Identity table */}
      <div className="border border-brand-grey/25 divide-y divide-brand-grey/20 font-mono text-xs font-sans">
        <div className="grid grid-cols-12 p-4">
          <span className="col-span-4 text-brand-lightgrey/30 uppercase font-bold">CLIENT NAME</span>
          <span className="col-span-8 text-white font-medium">{user.name}</span>
        </div>
        <div className="grid grid-cols-12 p-4">
          <span className="col-span-4 text-brand-lightgrey/30 uppercase font-bold">EMAIL ADDRESS</span>
          <span className="col-span-8 text-white font-medium">{user.email}</span>
        </div>
        <div className="grid grid-cols-12 p-4">
          <span className="col-span-4 text-brand-lightgrey/30 uppercase font-bold">CONTACT PHONE</span>
          <span className="col-span-8 text-white font-medium">{user.phone || "Not Configured"}</span>
        </div>
        <div className="grid grid-cols-12 p-4">
          <span className="col-span-4 text-brand-lightgrey/30 uppercase font-bold">PREFERRED SHIELDED SIZE</span>
          <span className="col-span-8 text-brand-accent font-extrabold">{user.shoeSize || "US 10.5"}</span>
        </div>
        <div className="grid grid-cols-12 p-4">
          <span className="col-span-4 text-brand-lightgrey/30 uppercase font-bold">SHIPPING BASE</span>
          <span className="col-span-8 text-white font-medium leading-relaxed">{user.address || "Not Configured"}</span>
        </div>
        <div className="grid grid-cols-12 p-4">
          <span className="col-span-4 text-brand-lightgrey/30 uppercase font-bold">CLIENT SINCE</span>
          <span className="col-span-8 text-white font-medium">{user.joinedDate}</span>
        </div>
      </div>
    </motion.div>
  );
};
