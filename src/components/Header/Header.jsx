/**
 * Header Component
 * 
 * Renders the global navigation header with scroll response, direct subdivision filtration buttons,
 * predictive search bar models, shopping cart alerts, and dynamic identity dropdown panels.
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, User, ShoppingCart, X } from "lucide-react";

export const Header = ({
  activePage,
  setActivePage,
  filters,
  setFilters,
  searchQuery,
  setSearchQuery,
  isScrolled,
  cartCount,
  onTriggerNotification,
  user,
  setUser,
  setAccountActiveTab,
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLogout = () => {
    setUser(prev => ({ ...prev, isLoggedIn: false }));
    onTriggerNotification("Successfully logged out from your secure client portal.");
  };

  return (
    <header
      className={`w-full top-0 sticky z-50 transition-all duration-300 border-b ${
        isScrolled 
          ? "bg-brand-black/95 backdrop-blur-md border-brand-grey h-16" 
          : "bg-brand-black border-brand-grey/40 h-20"
      }`}
    >
      <div className="flex justify-between items-center h-full px-6 md:px-16 max-w-7xl mx-auto w-full">
        
        <div className="flex items-center gap-12">
          {/* Branding Logo */}
          <button
            onClick={() => {
              setActivePage("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="text-lg md:text-xl font-syne font-bold tracking-tighter hover:text-brand-accent transition-colors cursor-pointer text-left"
            id="top-nav-logo"
          >
            SNEAKER LAB
          </button>
          
          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-[11px] font-mono font-bold tracking-wider">
            <button
              onClick={() => {
                setFilters({
                  category: "all",
                  gender: "men",
                  size: null,
                  colorway: null,
                  sortBy: "NEWEST FIRST",
                  maxPrice: 1000
                });
                setActivePage("collections");
              }}
              className={`py-2 transition-all border-b-2 hover:text-brand-white ${
                activePage === "collections" && filters.gender === "men"
                  ? "text-brand-white border-brand-accent"
                  : "text-brand-lightgrey/60 border-transparent"
              }`}
            >
              MEN
            </button>

            <button
              onClick={() => {
                setFilters({
                  category: "all",
                  gender: "women",
                  size: null,
                  colorway: null,
                  sortBy: "NEWEST FIRST",
                  maxPrice: 1000
                });
                setActivePage("collections");
              }}
              className={`py-2 transition-all border-b-2 hover:text-brand-white ${
                activePage === "collections" && filters.gender === "women"
                  ? "text-brand-white border-brand-accent"
                  : "text-brand-lightgrey/60 border-transparent"
              }`}
            >
              WOMEN
            </button>

            <button
              onClick={() => {
                setFilters({
                  category: "all",
                  gender: "kids",
                  size: null,
                  colorway: null,
                  sortBy: "NEWEST FIRST",
                  maxPrice: 1000
                });
                setActivePage("collections");
              }}
              className={`py-2 transition-all border-b-2 hover:text-brand-white ${
                activePage === "collections" && filters.gender === "kids"
                  ? "text-brand-white border-brand-accent"
                  : "text-brand-lightgrey/60 border-transparent"
              }`}
            >
              KIDS
            </button>

            <div className="h-4 w-[1px] bg-brand-grey/40 self-center mx-1"></div>

            <button
              onClick={() => {
                setFilters({
                  category: "all",
                  gender: "all",
                  size: null,
                  colorway: null,
                  sortBy: "NEWEST FIRST",
                  maxPrice: 1000
                });
                setActivePage("collections");
              }}
              className={`py-2 transition-all border-b-2 hover:text-brand-white ${
                activePage === "collections" && filters.category === "all" && filters.gender === "all" && filters.sortBy === "NEWEST FIRST"
                  ? "text-brand-white border-brand-accent"
                  : "text-brand-lightgrey/60 border-transparent"
              }`}
            >
              NEW ARRIVALS
            </button>
            
            <button
              onClick={() => {
                setFilters({
                  category: "all",
                  gender: "all",
                  size: null,
                  colorway: null,
                  sortBy: "MOST POPULAR",
                  maxPrice: 1000
                });
                setActivePage("collections");
              }}
              className={`py-2 transition-all border-b-2 hover:text-brand-white ${
                activePage === "collections" && filters.sortBy === "MOST POPULAR" && filters.gender === "all"
                  ? "text-brand-white border-brand-accent"
                  : "text-brand-lightgrey/60 border-transparent"
              }`}
            >
              COLLECTIONS
            </button>
            
            <button
              onClick={() => {
                setFilters({
                  category: "all",
                  gender: "all",
                  size: null,
                  colorway: null,
                  sortBy: "PRICE: LOW TO HIGH",
                  maxPrice: 300
                });
                setActivePage("collections");
              }}
              className={`py-2 transition-all border-b-2 hover:text-brand-white ${
                activePage === "collections" && filters.maxPrice <= 300 && filters.gender === "all"
                  ? "text-brand-white border-brand-accent"
                  : "text-brand-lightgrey/60 border-transparent"
              }`}
            >
              SALE
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-6">
          {/* Search Input HUD */}
          <div className={`hidden lg:flex items-center border ${isSearchOpen ? "border-brand-accent w-64" : "border-brand-grey w-48"} px-3 h-10 gap-2 transition-all duration-300`}>
            <Search size={14} className="text-brand-lightgrey/60" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setIsSearchOpen(true)}
              onBlur={() => setIsSearchOpen(false)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activePage !== "collections") {
                  setActivePage("collections");
                }
              }}
              placeholder="SEARCH MODELS..."
              className="bg-transparent border-none outline-none text-[10px] font-mono uppercase text-brand-white placeholder:text-brand-lightgrey/40 w-full focus:ring-0"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")}>
                <X size={12} className="text-brand-lightgrey/60" />
              </button>
            )}
          </div>

          {/* Account CTA Button with Dropdown */}
          <div className="relative" id="top-nav-user-dropdown-container">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className={`hover:text-brand-accent transition-colors cursor-pointer flex items-center justify-center p-1 ${isDropdownOpen ? "text-brand-accent" : "text-white"}`}
              title="Identity Account Portal"
            >
              <User size={18} />
            </button>

            {/* Dropdown Box styled exactly like the provided image */}
            <AnimatePresence>
              {isDropdownOpen && (
                <>
                  {/* Invisible background shield to intercept off-clicks and close dropdown */}
                  <div 
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setIsDropdownOpen(false)}
                  />
                  
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 mt-3.5 w-48 bg-brand-darkest border border-brand-grey/40 rounded-[6px] shadow-2xl z-50 py-1.5 overflow-hidden font-mono text-left"
                    style={{ backgroundColor: "#131212" }}
                  >
                    {user?.isLoggedIn ? (
                      <>
                        <button
                          onClick={() => {
                            setAccountActiveTab("profile");
                            setActivePage("account");
                            setIsDropdownOpen(false);
                          }}
                          className="w-full text-left px-5 py-2.5 text-[11px] text-brand-white/80 hover:bg-brand-medium hover:text-white transition-all cursor-pointer"
                        >
                          View profile
                        </button>
                        <button
                          onClick={() => {
                            setAccountActiveTab("orders");
                            setActivePage("account");
                            setIsDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 text-[11px] text-brand-white/80 hover:bg-brand-medium hover:text-white transition-all cursor-pointer"
                        >
                          Orders
                        </button>
                        <button
                          onClick={() => {
                            setAccountActiveTab("favourites");
                            setActivePage("account");
                            setIsDropdownOpen(false);
                          }}
                          className="w-full text-left px-5 py-2.5 text-[11px] text-brand-white/80 hover:bg-brand-medium hover:text-white transition-all cursor-pointer"
                        >
                          Favourites
                        </button>
                        <button
                          onClick={() => {
                            setAccountActiveTab("settings");
                            setActivePage("account");
                            setIsDropdownOpen(false);
                          }}
                          className="w-full text-left px-5 py-2.5 text-[11px] text-brand-white/80 hover:bg-brand-medium hover:text-white transition-all cursor-pointer mb-1.5"
                        >
                          Account Settings
                        </button>
                        
                        {/* Divider Line */}
                        <div className="border-t border-white/20 mx-4 my-1"></div>
                        
                        <button
                          onClick={() => {
                            handleLogout();
                            setIsDropdownOpen(false);
                          }}
                          className="w-full text-left px-5 py-2.5 text-[11px] text-brand-white/80 hover:bg-brand-medium hover:text-red-400 transition-all cursor-pointer mt-1"
                        >
                          Logout
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => {
                          setAccountActiveTab("profile");
                          setActivePage("account");
                          setIsDropdownOpen(false);
                        }}
                        className="w-full text-left px-5 py-3 text-[11px] text-brand-accent hover:bg-brand-medium font-bold transition-all cursor-pointer"
                      >
                        Log In Portal
                      </button>
                    )}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Shopping Cart Trigger Icon */}
          <button
            onClick={() => setActivePage("cart")}
            className="relative hover:text-brand-accent transition-all duration-200 active:scale-95"
            id="top-nav-cart-trigger"
          >
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-accent text-white leading-none text-[9px] font-bold w-4 h-4 rounded-none flex items-center justify-center tracking-tighter">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
