/**
 * AccountOrders Component
 * 
 * Displays the purchase order invoices. Enables tracking, order item summaries,
 * status checks, and navigational links to individual catalog silhouettes.
 */

import React from "react";
import { Eye } from "lucide-react";
import { motion } from "motion/react";
import { formatCurrency } from "../../includes/formatters";

export const AccountOrders = ({
  user,
  setFilters,
  setActivePage,
  navigateToPdp,
}) => {
  return (
    <motion.div
      key="orders-tab"
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-lg font-syne font-bold text-white mb-2 uppercase tracking-wide">
          Purchase Order Logs
        </h2>
        <p className="text-xs text-brand-lightgrey/60 font-mono">
          Track and view invoices for technical streetwear deliveries.
        </p>
      </div>

      {user.orders.length === 0 ? (
        <div className="border border-brand-grey/20 p-12 text-center text-brand-lightgrey/50 font-mono text-xs">
          <p className="mb-4 uppercase tracking-widest">You have completed zero historic purchases on this account.</p>
          <button
            onClick={() => {
              setFilters(prev => ({ ...prev, category: "all" }));
              setActivePage("collections");
            }}
            className="bg-brand-accent text-white px-6 py-2.5 hover:bg-white hover:text-black transition-all cursor-pointer font-bold"
          >
            BROWSE SNEAKERS
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {user.orders.map((order, oIdx) => (
            <div key={order.orderId || oIdx} className="border border-brand-grey/25 bg-brand-black/20 font-mono text-xs overflow-hidden">
              
              {/* Order Header */}
              <div className="bg-brand-dark border-b border-brand-grey/20 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <span className="text-[10px] text-brand-lightgrey/40 block leading-none mb-1.5 uppercase font-bold">ORDER IDENTIFICATION</span>
                  <span className="text-white font-extrabold tracking-wider">{order.orderId}</span>
                </div>
                
                <div className="flex flex-wrap gap-4 text-right">
                  <div className="text-left sm:text-right">
                    <span className="text-[10px] text-brand-lightgrey/40 block leading-none mb-1.5 uppercase font-bold">ORDER PLACE DATE</span>
                    <span className="text-white font-medium">{order.date}</span>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="text-[10px] text-brand-lightgrey/40 block leading-none mb-1.5 uppercase font-bold">TOTAL VALUE</span>
                    <span className="text-brand-accent font-extrabold">{formatCurrency(order.total)}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-brand-black border border-brand-grey/30 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-green-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"></span>
                    {order.status || "PROCESSING"}
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-4 divide-y divide-brand-grey/10">
                {order.items.map((item, iIdx) => (
                  <div key={iIdx} className="flex gap-4 py-3 first:pt-0 last:pb-0 items-center justify-between">
                    <div className="flex gap-4 items-center text-left">
                      <div 
                        className="w-12 h-12 bg-wrap border border-brand-grey/20 overflow-hidden cursor-pointer shrink-0" 
                        onClick={() => navigateToPdp(item.product.id)}
                      >
                        <img src={item.product?.defaultImage} alt="Sneaker item" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 
                          onClick={() => navigateToPdp(item.product.id)}
                          className="font-bold text-white uppercase hover:text-brand-accent transition-colors cursor-pointer text-xs leading-tight"
                        >
                          {item.product?.name}
                        </h4>
                        <p className="text-[9px] text-brand-lightgrey/50 tracking-wider mt-1 block uppercase">
                          SIZE: US {item.selectedSize} / QTY: {item.quantity} / PRICE: {formatCurrency(item.product?.price)}
                        </p>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => navigateToPdp(item.product.id)}
                      className="border border-brand-grey/40 hover:border-white p-1 text-white/60 hover:text-white transition-colors"
                      title="Inspect Sneaker"
                    >
                      <Eye size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};
