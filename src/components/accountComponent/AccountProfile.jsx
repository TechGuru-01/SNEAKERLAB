import React, { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { accountDetails } from "../../includes/profileServices/accountCredentials";

export const AccountProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const data = await accountDetails();
        setUser(data.user || data);
      } catch (err) {
        setError(err.message || "Failed to load profile details.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12 text-brand-accent">
        <Loader2 className="animate-spin mr-2" size={24} />
        <span className="font-mono text-xs uppercase tracking-widest text-white">
          Loading Client Record...
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 border border-red-500/30 bg-red-500/10 text-red-400 font-mono text-xs">
        {error}
      </div>
    );
  }

  // Client Full Name fallback
  const clientName =
    user?.name ||
    `${user?.first_name || ""} ${user?.last_name || ""}`.trim();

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
          Overview of credentials and membership status. Locked in Secure
          Preview environment.
        </p>
      </div>

      {/* Credentials Table */}
      <div className="border border-brand-grey/25 divide-y divide-brand-grey/20 font-mono text-xs font-sans">
        <div className="grid grid-cols-12 p-4">
          <span className="col-span-4 text-brand-lightgrey/30 uppercase font-bold">
            CLIENT NAME
          </span>
          <span className="col-span-8 text-white font-medium">
            {clientName}
          </span>
        </div>
        <div className="grid grid-cols-12 p-4">
          <span className="col-span-4 text-brand-lightgrey/30 uppercase font-bold">
            EMAIL ADDRESS
          </span>
          <span className="col-span-8 text-white font-medium">
            {user?.email || "Not Configured"}
          </span>
        </div>
        <div className="grid grid-cols-12 p-4">
          <span className="col-span-4 text-brand-lightgrey/30 uppercase font-bold">
            CONTACT PHONE
          </span>
          <span className="col-span-8 text-white font-medium">
            {user?.phone || "Not Configured"}
          </span>
        </div>
        <div className="grid grid-cols-12 p-4">
          <span className="col-span-4 text-brand-lightgrey/30 uppercase font-bold">
            PREFERRED SHIELDED SIZE
          </span>
          <span className="col-span-8 text-brand-accent font-extrabold">
            {user?.shoeSize || user?.size || "Not Configured"}
          </span>
        </div>
        <div className="grid grid-cols-12 p-4">
          <span className="col-span-4 text-brand-lightgrey/30 uppercase font-bold">
            SHIPPING BASE
          </span>
          <span className="col-span-8 text-white font-medium leading-relaxed">
            {user?.address || "Not Configured"}
          </span>
        </div>
        <div className="grid grid-cols-12 p-4">
          <span className="col-span-4 text-brand-lightgrey/30 uppercase font-bold">
            CLIENT SINCE
          </span>
          <span className="col-span-8 text-white font-medium">
            {user?.joinedDate || user?.created_at || user?.date
              ? new Date(
                  user.joinedDate || user.created_at || user.date,
                ).toLocaleDateString()
              : "N/A"}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
