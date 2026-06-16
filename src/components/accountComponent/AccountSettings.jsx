/**
 * AccountSettings Component
 * 
 * Manages user customization parameters, including default shoe size,
 * mobile contacts, and delivery addresses. Uses local tracking form indices.
 */

import React, { useState } from "react";
import { Save } from "lucide-react";
import { motion } from "motion/react";

export const AccountSettings = ({
  user,
  setUser,
  onTriggerNotification,
}) => {
  const [editingName, setEditingName] = useState(user.name || "");
  const [editingPhone, setEditingPhone] = useState(user.phone || "");
  const [editingAddress, setEditingAddress] = useState(user.address || "");
  const [editingSize, setEditingSize] = useState(user.shoeSize || "US 10.5");
  const [isSaving, setIsSaving] = useState(false);

  const handleUpdateSettings = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setUser(prev => ({
        ...prev,
        name: editingName,
        phone: editingPhone,
        address: editingAddress,
        shoeSize: editingSize
      }));
      setIsSaving(false);
      onTriggerNotification("Account details successfully updated inside secure Sneaker Lab database.");
    }, 1000);
  };

  return (
    <motion.div
      key="settings-tab"
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-lg font-syne font-bold text-white mb-2 uppercase tracking-wide">
          Account Parameters Settings
        </h2>
        <p className="text-xs text-brand-lightgrey/60 font-mono">
          Maintain addresses, billing configurations, and shoe size defaults.
        </p>
      </div>

      <form onSubmit={handleUpdateSettings} className="space-y-5 font-mono text-xs text-left">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">CLIENT NAME</label>
            <input
              type="text"
              required
              value={editingName}
              onChange={(e) => setEditingName(e.target.value)}
              className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent px-3 text-white outline-none"
              style={{ borderRadius: "0px" }}
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">PREFERRED SNEAKER SIZE</label>
            <select
              value={editingSize}
              onChange={(e) => setEditingSize(e.target.value)}
              className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent px-3 text-white outline-none cursor-pointer"
              style={{ borderRadius: "0px" }}
            >
              <option value="US 7.0">US 7.0</option>
              <option value="US 8.0">US 8.0</option>
              <option value="US 8.5">US 8.5</option>
              <option value="US 9.0">US 9.0</option>
              <option value="US 9.5">US 9.5</option>
              <option value="US 10.0">US 10.0</option>
              <option value="US 10.5">US 10.5</option>
              <option value="US 11.0">US 11.0</option>
              <option value="US 12.0">US 12.0</option>
              <option value="US 13.0">US 13.0</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">MOBILE PHONE</label>
          <input
            type="text"
            value={editingPhone}
            onChange={(e) => setEditingPhone(e.target.value)}
            placeholder="+1 (555) 000-0000"
            className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent px-3 text-white outline-none"
            style={{ borderRadius: "0px" }}
          />
        </div>

        <div>
          <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">SHIPPING BASE STREET ADDRESS</label>
          <textarea
            rows={3}
            value={editingAddress}
            onChange={(e) => setEditingAddress(e.target.value)}
            placeholder="ENTER SHIPPING DESTINATION BASE"
            className="w-full bg-brand-black border border-brand-grey focus:border-brand-accent p-3 text-white outline-none resize-none leading-relaxed"
            style={{ borderRadius: "0px" }}
          />
        </div>

        <div className="pt-4 border-t border-brand-grey/15">
          <button
            type="submit"
            disabled={isSaving}
            className="w-full sm:w-auto px-8 h-12 bg-white text-black hover:bg-brand-accent hover:text-white transition-all cursor-pointer font-bold flex items-center justify-center gap-2"
          >
            <Save size={14} />
            {isSaving ? "SAVING LOGS..." : "SAVE DETAILS"}
          </button>
        </div>
      </form>
    </motion.div>
  );
};
