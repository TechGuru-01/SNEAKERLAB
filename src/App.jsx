/**
 * App Scaffold Component
 *
 * Handles single-page routing, server-side session authentication (via Express Session),
 * global shopping cart state, and UI feedback notifications.
 */

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { AnimatePresence } from "motion/react";
import { PRODUCTS } from "./data";

// Modular Reusable Layout Components
import { SplashScreen } from "./components/SplashScreen/SplashScreen";
import { ToastNotification } from "./components/ToastNotification/ToastNotification";
import { Header } from "./components/Header/Header";
import { Footer } from "./components/Footer/Footer";

// Modular Subpage Components
import { Home } from "./pages/Home/Home";
import { Collections } from "./pages/Collections/Collections";
import { ProductDetail } from "./pages/ProductDetail/ProductDetail";
import { Cart } from "./pages/Cart/Cart";
import { Account } from "./pages/Account/Account";

export default function App() {
  // Page Routing State
  const [activePage, setActivePage] = useState("home");
  const [accountActiveTab, setAccountActiveTab] = useState("profile");

  // PDP State
  const [selectedProductId, setSelectedProductId] = useState(
    "j1-shattered-backboard",
  );

  // Cart State
  const [cart, setCart] = useState([]);

  // Session Hydration Loader
  const [isAuthenticating, setIsAuthenticating] = useState(true);

  // 💡 CLEAN USER STATE (Pure Server Session - No LocalStorage)
  const [user, setUser] = useState({
    isLoggedIn: false,
    name: "",
    email: "",
    shoeSize: "US 10.5",
    phone: "",
    address: "",
    membershipLevel: "STANDARD CLIENT",
    joinedDate: "",
    avatar: "",
    wishlist: [],
    orders: [],
    raw: null,
  });

  // UI Interactive States
  const [isScrolled, setIsScrolled] = useState(false);
  const [notification, setNotification] = useState(null);
  const [showSplash, setShowSplash] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter State (Collections Page)
  const [filters, setFilters] = useState({
    category: "all",
    gender: "all",
    size: null,
    colorway: null,
    maxPrice: 1000,
    sortBy: "NEWEST FIRST",
  });

  // SESSION HANDLER: Direct query sa Express Session Table via `/api/auth/me`
  useEffect(() => {
    const checkPersistedSession = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/auth/me", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include", // Hugutin ang session cookie
        });

        if (response.ok) {
          const backendData = await response.json();
          const fetchedUser = backendData.user || backendData;

          setUser({
            isLoggedIn: true,
            name: fetchedUser.first_name
              ? `${fetchedUser.first_name} ${fetchedUser.last_name || ""}`.trim()
              : fetchedUser.name || "Elite Client",
            email: fetchedUser.email || "",
            shoeSize: fetchedUser.shoeSize || "US 10.5",
            phone: fetchedUser.phone || "",
            address: fetchedUser.address || "",
            membershipLevel:
              fetchedUser.membershipLevel || "SNEAKER LAB ELITE LEVEL 1",
            joinedDate:
              fetchedUser.created_at ||
              fetchedUser.joinedDate ||
              "CLIENT MEMBER",
            avatar:
              fetchedUser.avatar ||
              "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
            wishlist: fetchedUser.wishlist || [],
            orders: fetchedUser.orders || [],
            raw: fetchedUser,
          });
        } else {
          // Walang valid active session sa session table
          setUser((prev) => ({ ...prev, isLoggedIn: false }));
        }
      } catch (error) {
        console.warn("Session background verification error:", error);
      } finally {
        setIsAuthenticating(false);
      }
    };

    checkPersistedSession();
  }, []);

  const triggerNotification = useCallback((message) => {
    setNotification(message);
    const timer = setTimeout(() => {
      setNotification(null);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const toggleWishlist = (product) => {
    if (!user.isLoggedIn) {
      triggerNotification("Please log in to manage your wishlist.");
      return;
    }
    const exists = user.wishlist.includes(product.id);
    let nextWishlist;
    if (exists) {
      nextWishlist = user.wishlist.filter((id) => id !== product.id);
      triggerNotification(`Removed ${product.name} from favourites.`);
    } else {
      nextWishlist = [...user.wishlist, product.id];
      triggerNotification(`Saved ${product.name} inside your favourites.`);
    }

    // Direct State Update (Dapat may backend endpoint din ito pagnaka-integrate na)
    setUser((prev) => ({ ...prev, wishlist: nextWishlist }));
  };

  const onCheckoutSuccess = (orderData) => {
    const newOrder = {
      orderId: orderData.orderId,
      date: new Date().toISOString().split("T")[0],
      items: [...cart],
      subtotal: orderData.subtotal,
      tax: orderData.tax,
      shipping: orderData.shipping,
      total: orderData.total,
      status: "PROCESSING",
    };
    setUser((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
    }));
  };

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Switch to PDP helper
  const navigateToPdp = (id) => {
    setSelectedProductId(id);
    setActivePage("pdp");
    window.scrollTo(0, 0);
  };

  // Cart operations
  const addToCart = (product, size) => {
    if (product.status === "OUT OF STOCK") {
      triggerNotification(`${product.name} is currently out of stock.`);
      return;
    }
    const cartId = `${product.id}-${size}`;
    const existing = cart.find((item) => item.id === cartId);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === cartId ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      );
    } else {
      setCart([
        ...cart,
        { id: cartId, product, selectedSize: size, quantity: 1 },
      ]);
    }
    triggerNotification(`Added ${product.name} (US ${size}) to your bag.`);
  };

  const updateCartQty = (id, delta) => {
    setCart(
      cart
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0),
    );
  };

  const removeCartItem = (id, name) => {
    setCart(cart.filter((item) => item.id !== id));
    triggerNotification(`Removed ${name} from your bag.`);
  };

  const cartCount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  }, [cart]);

  const handleSearchChange = (query) => {
    setSearchQuery(query.trimStart());
  };

  if (isAuthenticating) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center font-mono text-xs tracking-widest text-brand-lightgrey/40">
        AUTHENTICATING SECURE SESSION...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-black text-brand-white selection:bg-brand-accent selection:text-white flex flex-col font-sans transition-colors duration-200">
      {/* EXQUISITE BRUTALIST LAB SPLASH SCREEN COMPONENT */}
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      {/* Toast Notification HUD COMPONENT */}
      <ToastNotification
        message={notification}
        onClose={() => setNotification(null)}
      />

      {/* Modular Header Navigation Component */}
      <Header
        activePage={activePage}
        setActivePage={setActivePage}
        filters={filters}
        setFilters={setFilters}
        searchQuery={searchQuery}
        setSearchQuery={handleSearchChange}
        isScrolled={isScrolled}
        cartCount={cartCount}
        onTriggerNotification={triggerNotification}
        user={user}
        setUser={setUser}
        setAccountActiveTab={setAccountActiveTab}
      />

      {/* Main Container Content */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {activePage === "home" && (
            <Home
              navigateToPdp={navigateToPdp}
              onTriggerNotification={triggerNotification}
              setFilters={setFilters}
              setActivePage={setActivePage}
            />
          )}

          {activePage === "collections" && (
            <Collections
              filters={filters}
              setFilters={setFilters}
              searchQuery={searchQuery}
              setSearchQuery={handleSearchChange}
              navigateToPdp={navigateToPdp}
              onTriggerNotification={triggerNotification}
            />
          )}

          {activePage === "pdp" && (
            <ProductDetail
              selectedProductId={selectedProductId}
              navigateToPdp={navigateToPdp}
              addToCart={addToCart}
              onTriggerNotification={triggerNotification}
              setActivePage={setActivePage}
              setFilters={setFilters}
              filters={filters}
              toggleWishlist={toggleWishlist}
              wishlist={user.wishlist}
            />
          )}

          {activePage === "cart" && (
            <Cart
              cart={cart}
              setCart={setCart}
              updateCartQty={updateCartQty}
              removeCartItem={removeCartItem}
              navigateToPdp={navigateToPdp}
              onTriggerNotification={triggerNotification}
              setFilters={setFilters}
              filters={filters}
              setActivePage={setActivePage}
              onCheckoutSuccess={onCheckoutSuccess}
            />
          )}

          {activePage === "account" && (
            <Account
              user={user}
              setUser={setUser}
              activeTab={accountActiveTab}
              setActiveTab={setAccountActiveTab}
              navigateToPdp={navigateToPdp}
              addToCart={addToCart}
              toggleWishlist={toggleWishlist}
              onTriggerNotification={triggerNotification}
              setFilters={setFilters}
              setActivePage={setActivePage}
            />
          )}
        </AnimatePresence>
      </main>

      {/* FOOTER COMPONENT */}
      <Footer onTriggerNotification={triggerNotification} />
    </div>
  );
}
