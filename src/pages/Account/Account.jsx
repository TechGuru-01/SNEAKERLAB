/**
 * Account Page Component
 *
 * Manages user authentication state routing, tab panels, and global
 * account session contexts. Delegates individual subpages to modular components.
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";

import { LoginForm } from "../../components/accountComponent/LoginForm";
import { SignupForm } from "../../components/accountComponent/SignupForm";
import { AccountProfile } from "../../components/accountComponent/AccountProfile";
import { AccountOrders } from "../../components/accountComponent/AccountOrders";
import { AccountFavourites } from "../../components/accountComponent/AccountFavourites";
import { AccountSettings } from "../../components/accountComponent/AccountSettings";

export const Account = ({
  user,
  setUser,
  activeTab,
  setActiveTab,
  navigateToPdp,
  addToCart,
  toggleWishlist,
  onTriggerNotification,
  setFilters,
  setActivePage,
}) => {
  // Authentication Switch Mode ("login" or "signup")
  const [authMode, setAuthMode] = useState("login");

  // ✅ NEW: Handles state synchronization for social buttons clicked inside the Signup Form
  const handleSocialAuthSuccess = (backendData) => {
    const combinedName =
      backendData.user?.first_name && backendData.user?.last_name
        ? `${backendData.user.first_name} ${backendData.user.last_name}`
        : backendData.name || "Elite Client";

    setUser({
      isLoggedIn: true,
      name: combinedName,
      email: backendData.user?.email || backendData.email || "",
      shoeSize: backendData.user?.size || "US 10.5",
      phone: backendData.user?.phone || "",
      address: backendData.user?.address || "",
      membershipLevel:
        backendData.user?.membershipLevel || "SNEAKER LAB ELITE LEVEL 1",
      joinedDate: backendData.user?.created_at
        ? new Date(backendData.user.created_at).toLocaleDateString()
        : "NEW CLIENT",
      wishlist: backendData.user?.wishlist || [],
      orders: backendData.user?.orders || [],
    });

    if (typeof onTriggerNotification === "function") {
      onTriggerNotification(`Access Granted. Welcome back!`);
    }
  };

  if (!user.isLoggedIn) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.35 }}
        className="max-w-xl w-full mx-auto px-6 py-16 text-left font-mono"
      >
        <div className="bg-brand-darkest border border-brand-grey/20 p-8 shadow-2xl relative">
          <div className="absolute top-0 left-0 bg-brand-accent text-white px-3 py-1 text-[9px] tracking-widest font-bold uppercase">
            {authMode === "login"
              ? "SECURE ACCESS ENTRY"
              : "ELITE CREATION SUITE"}
          </div>

          <h2 className="text-xl font-syne font-extrabold text-white mt-4 mb-2 uppercase tracking-wide">
            SNEAKER LAB PORTAL
          </h2>
          <p className="text-xs text-brand-lightgrey/60 mb-8 leading-relaxed font-sans">
            {authMode === "login"
              ? "Authentication is required to view elite client privileges, orders receipt, and custom favourites arrays."
              : "Register your client record to build customized sneaker grails lists, pre-set release sizing, and track shipping pipelines."}
          </p>

          <AnimatePresence mode="wait">
            {authMode === "login" ? (
              <LoginForm
                onLogin={(backendData) => {
                  // 🔒 Completely untouched structural login state configuration
                  const combinedName =
                    backendData.user?.first_name && backendData.user?.last_name
                      ? `${backendData.user.first_name} ${backendData.user.last_name}`
                      : backendData.name || "Elite Client";

                  setUser({
                    isLoggedIn: true,
                    name: combinedName,
                    email: backendData.user?.email || backendData.email || "",
                    shoeSize: backendData.user?.size || "US 10.5",
                    phone: backendData.user?.phone || "",
                    address: backendData.user?.address || "",
                    membershipLevel:
                      backendData.user?.membershipLevel ||
                      "SNEAKER LAB ELITE LEVEL 1",
                    joinedDate: backendData.user?.created_at
                      ? new Date(
                          backendData.user.created_at,
                        ).toLocaleDateString()
                      : "NEW CLIENT",
                    wishlist: backendData.user?.wishlist || [],
                    orders: backendData.user?.orders || [],
                  });

                  if (typeof onTriggerNotification === "function") {
                    onTriggerNotification(`Access Granted. Welcome back!`);
                  }
                }}
                onTriggerNotification={onTriggerNotification}
                onSwitchToSignup={() => setAuthMode("signup")}
              />
            ) : (
              <SignupForm
                setUser={setUser}
                onAuthSuccess={handleSocialAuthSuccess} // ✅ FIXED: Hooked up state receiver for social login redirection inside Signup Form
                onTriggerNotification={onTriggerNotification}
                onSwitchToLogin={() => setAuthMode("login")}
              />
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    );
  }

  // Tab labels (Added safe fallback option chaining '?.' for initial arrays)
  const tabConfig = [
    { id: "profile", label: "PROFILE" },
    { id: "orders", label: `ORDERS (${user.orders?.length || 0})` },
    { id: "favourites", label: `FAVOURITES (${user.wishlist?.length || 0})` },
    { id: "settings", label: "SETTINGS" },
  ];

  return (
    <motion.div
      key="account"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-7xl mx-auto px-6 md:px-16 py-12 text-left"
    >
      {/* 1. BREADCRUMBS */}
      <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-brand-lightgrey/40 mb-8 uppercase">
        <button
          onClick={() => setActivePage("home")}
          className="hover:text-brand-accent transition-colors"
        >
          HOME
        </button>
        <span>/</span>
        <span className="text-white">CLIENT PORTAL</span>
        <span>/</span>
        <span className="text-brand-accent">{activeTab}</span>
      </div>

      {/* 2. HEADER */}
      <div className="border-b border-brand-grey/20 pb-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="inline-block bg-brand-accent text-white px-2 py-0.5 text-[8px] font-mono tracking-widest uppercase mb-3 font-bold">
            CLIENT PORTAL
          </span>
          <h1 className="text-3xl font-syne font-extrabold text-white uppercase leading-none tracking-tight">
            MY SNEAKER LAB CORE
          </h1>
        </div>

        {/* Dynamic mini banner */}
        <div className="font-mono text-xs text-brand-lightgrey/50 text-right shrink-0">
          <p className="text-white font-bold">{user.name}</p>
          <p className="text-[10px] text-brand-accent font-bold mt-1 uppercase tracking-widest">
            {user.membershipLevel}
          </p>
        </div>
      </div>

      {/* 3. CORE INTERACTIVE CONTAINER */}
      <div className="grid grid-cols-12 gap-10 items-start">
        {/* SIDE BAR BUTTON NAVIGATION */}
        <nav className="col-span-12 md:col-span-3 flex flex-col gap-3 font-mono text-xs font-bold tracking-wider">
          {tabConfig.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`h-12 border px-6 flex items-center justify-between text-left transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-white text-black border-white font-bold shadow-lg"
                  : "border-brand-grey/25 text-brand-lightgrey/60 hover:border-white/50 hover:text-white"
              }`}
            >
              <span>{tab.label}</span>
              <ArrowRight
                size={12}
                className={`${activeTab === tab.id ? "opacity-100 translate-x-1" : "opacity-0"} transition-all`}
              />
            </button>
          ))}
        </nav>

        {/* TAB ACTIVE PANEL VIEWPORT */}
        <div className="col-span-12 md:col-span-9 bg-brand-darkest border border-brand-grey/15 p-6 md:p-8 min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === "profile" && <AccountProfile user={user} />}

            {activeTab === "orders" && (
              <AccountOrders
                user={user}
                setFilters={setFilters}
                setActivePage={setActivePage}
                navigateToPdp={navigateToPdp}
              />
            )}

            {activeTab === "favourites" && (
              <AccountFavourites
                user={user}
                addToCart={addToCart}
                toggleWishlist={toggleWishlist}
                setFilters={setFilters}
                setActivePage={setActivePage}
                navigateToPdp={navigateToPdp}
              />
            )}

            {activeTab === "settings" && (
              <AccountSettings
                user={user}
                setUser={setUser}
                onTriggerNotification={onTriggerNotification}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
