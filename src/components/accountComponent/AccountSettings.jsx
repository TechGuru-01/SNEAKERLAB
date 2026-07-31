import React, { useState, useEffect } from "react";
import { Save, Loader2 } from "lucide-react";
import { motion } from "motion/react";

import { accountDetails } from "../../includes/profileServices/accountCredentials";
import { updateUser } from "../../includes/profileServices/updateCredentials";

export const AccountSettings = ({ onTriggerNotification }) => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    size: "US 10.5",
    phone: "",
    address: "",
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadProfile = async () => {
    setIsLoading(true);
    try {
      const data = await accountDetails();
      const userData = data?.user || data;

      if (userData) {
        setFormData({
          first_name: userData.first_name || userData.firstName || "",
          last_name: userData.last_name || userData.lastName || "",
          size: userData.size || "US 10.5",
          phone: userData.phone || "",
          address: userData.address || "",
        });
      }
    } catch (error) {
      console.error("Failed to load user profile:", error);
      onTriggerNotification?.("Could not load account details from database.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdateSettings = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      await updateUser(formData);
      await loadProfile();

      onTriggerNotification?.(
        "Account details successfully updated inside secure Sneaker Lab database.",
      );
    } catch (error) {
      console.error("Failed to update profile:", error);
      onTriggerNotification?.(
        error.message || "Failed to update account settings.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-brand-lightgrey/60 font-mono text-xs">
        <Loader2 className="animate-spin mb-3 text-white" size={24} />
        <span>FETCHING BACKEND DATA...</span>
      </div>
    );
  }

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

      <form
        onSubmit={handleUpdateSettings}
        className="space-y-5 font-mono text-xs text-left"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
              First Name
            </label>
            <input
              name="first_name"
              type="text"
              value={formData.first_name}
              onChange={handleChange}
              placeholder="FIRST NAME"
              className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent px-3 text-white outline-none"
              style={{ borderRadius: "0px" }}
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
              Last Name
            </label>
            <input
              name="last_name"
              type="text"
              value={formData.last_name}
              onChange={handleChange}
              placeholder="LAST NAME"
              className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent px-3 text-white outline-none"
              style={{ borderRadius: "0px" }}
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
              PREFERRED SNEAKER SIZE
            </label>
            <select
              name="size"
              value={formData.size}
              onChange={handleChange}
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

          <div>
            <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
              MOBILE PHONE
            </label>
            <input
              name="phone"
              type="text"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (555) 000-0000"
              className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent px-3 text-white outline-none"
              style={{ borderRadius: "0px" }}
            />
          </div>
        </div>

        <div>
          <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
            SHIPPING BASE STREET ADDRESS
          </label>
          <textarea
            name="address"
            rows={3}
            value={formData.address}
            onChange={handleChange}
            placeholder="ENTER SHIPPING DESTINATION BASE"
            className="w-full bg-brand-black border border-brand-grey focus:border-brand-accent p-3 text-white outline-none resize-none leading-relaxed"
            style={{ borderRadius: "0px" }}
          />
        </div>

        <div className="pt-4 border-t border-brand-grey/15">
          <button
            type="submit"
            disabled={isSaving}
            className="w-full sm:w-auto px-8 h-12 bg-white text-black hover:bg-brand-accent hover:text-white transition-all cursor-pointer font-bold flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Save size={14} />
            {isSaving ? "SAVING LOGS..." : "SAVE DETAILS"}
          </button>
        </div>
      </form>
    </motion.div>
  );
};
