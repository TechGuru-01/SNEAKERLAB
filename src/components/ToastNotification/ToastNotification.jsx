/**
 * ToastNotification Component
 * 
 * Provides client-facing alerts or system notifications triggered
 * during checkout, login, cart modifications, or other sandbox events.
 */

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

export const ToastNotification = ({ message, onClose }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: 20, scale: 0.9, filter: "blur(4px)", transition: { duration: 0.25, ease: "easeIn" } }}
          transition={{ type: "spring", damping: 22, stiffness: 160 }}
          className="fixed bottom-6 right-6 z-50 bg-brand-accent border border-white/20 text-white px-6 py-4 rounded-none shadow-2xl flex items-center justify-between gap-4 max-w-md text-left"
        >
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tracking-widest uppercase font-bold text-white/95 shrink-0">[LAB LOG]:</span>
            <p className="text-sm font-medium leading-relaxed">{message}</p>
          </div>
          <button onClick={onClose} className="text-white hover:text-black/80 transition-colors p-1" title="Close log">
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
