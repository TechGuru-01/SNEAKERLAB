/**
 * App Scaffold Component
 *
 * Provides the main single-page routing state, user account global session indices,
 * active shopping cart items, layout components (Header, Footer, SplashScreen),
 * and client-facing feedback notifications.
 */

import React, { useState, useMemo, useEffect } from "react";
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

  // User Profile, Orders and Wishlist state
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
  });

  // UI Interactive States
  const [isScrolled, setIsScrolled] = useState(false);
  const [notification, setNotification] = useState(null);
  const [showSplash, setShowSplash] = useState(true);
  const [searchQuery, setSearchQuery] = useState(""); // starts as clean empty

  // Filter State (Collections Page)
  const [filters, setFilters] = useState({
    category: "all",
    gender: "all",
    size: null,
    colorway: null,
    maxPrice: 1000,
    sortBy: "NEWEST FIRST",
  });

  // SESSION HANDLER: Re-authenticate user profile on page refresh
  useEffect(() => {
    const checkPersistedSession = async () => {
      const savedToken = localStorage.getItem("token");

      if (!savedToken) {
        setIsAuthenticating(false);
        return;
      }

      try {
        // Exchange saved token for complete authenticated profile data
        const response = await fetch("http://localhost:5000/api/auth/me", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${savedToken}`,
            "Content-Type": "application/json",
          },
        });

        if (response.ok) {
          const backendData = await response.json();

          setUser({
            isLoggedIn: true,
            name: backendData.user?.name || backendData.name || "Elite Client",
            email: backendData.user?.email || backendData.email || "",
            shoeSize: backendData.user?.shoeSize || "US 10.5",
            phone: backendData.user?.phone || "",
            address: backendData.user?.address || "",
            membershipLevel:
              backendData.user?.membershipLevel || "SNEAKER LAB ELITE LEVEL 1",
            joinedDate: backendData.user?.joinedDate || "CLIENT MEMBER",
            avatar:
              backendData.user?.avatar ||
              "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
            wishlist: backendData.user?.wishlist || [],
            orders: backendData.user?.orders || [],
          });
        } else {
          // Token expired or invalid -> clear bad local session tokens
          localStorage.removeItem("token");
          localStorage.removeItem("userRole");
        }
      } catch (error) {
        console.error("Session verification pipeline crashed:", error);
      } finally {
        setIsAuthenticating(false);
      }
    };

    checkPersistedSession();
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

  // Track scroll position for sticky background effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Show dynamic self-clearing toast alerts
  const triggerNotification = (message) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Switch to PDP helper
  const navigateToPdp = (id) => {
    setSelectedProductId(id);
    setActivePage("pdp");
    window.scrollTo({ top: 0, behavior: "instant" });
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

  // FIX: Changed crash-causing searchQuery("") function invocation to the correct state setter hook method
  useEffect(() => {
    if (searchQuery === " ") {
      setSearchQuery("");
    }
  }, [searchQuery]);

  // Optional placeholder layout while verifying session token on initial mount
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
        setSearchQuery={setSearchQuery}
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
          {/* State Page 1: HOME LANDING PAGE */}
          {activePage === "home" && (
            <Home
              navigateToPdp={navigateToPdp}
              onTriggerNotification={triggerNotification}
              setFilters={setFilters}
              setActivePage={setActivePage}
            />
          )}

          {/* State Page 2: COLLECTIONS LISTING CATALOG */}
          {activePage === "collections" && (
            <Collections
              filters={filters}
              setFilters={setFilters}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              navigateToPdp={navigateToPdp}
              onTriggerNotification={triggerNotification}
            />
          )}

          {/* State Page 3: PRODUCT DETAIL PAGE (PDP) */}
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

          {/* State Page 4: SHOPPING CART OVERVIEW */}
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

          {/* State Page 5: CLIENT PORTAL / ACCOUNT VIEW */}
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
