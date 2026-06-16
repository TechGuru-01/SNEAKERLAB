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
  const [selectedProductId, setSelectedProductId] = useState("j1-shattered-backboard");

  // Cart State
  const [cart, setCart] = useState([]);

  // User Profile, Orders and Wishlist state
  const [user, setUser] = useState({
    isLoggedIn: true,
    name: "Elijah Boon",
    email: "elijahboon986@gmail.com",
    shoeSize: "US 10.5",
    phone: "+1 (555) 381-0985",
    address: "10985 Sneaker Blvd, Portland, OR 97201",
    membershipLevel: "SNEAKER LAB ELITE LEVEL 4",
    joinedDate: "MARCH 2024",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    wishlist: ["j1-chicago", "nb-9060-rain-cloud"],
    orders: [
      {
        orderId: "SL-618492",
        date: "2026-04-12",
        items: [
          {
            product: PRODUCTS.find(p => p.id === "j1-chicago") || PRODUCTS[1],
            selectedSize: "10.5",
            quantity: 1
          }
        ],
        subtotal: 850,
        tax: 68.00,
        shipping: 0,
        total: 918.00,
        status: "DELIVERED"
      },
      {
        orderId: "SL-521948",
        date: "2026-05-10",
        items: [
          {
            product: PRODUCTS.find(p => p.id === "nb-9060-rain-cloud") || PRODUCTS[6],
            selectedSize: "10.5",
            quantity: 1
          }
        ],
        subtotal: 180,
        tax: 14.40,
        shipping: 15,
        total: 209.40,
        status: "IN TRANSIT"
      }
    ]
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
    sortBy: "NEWEST FIRST"
  });

  const toggleWishlist = (product) => {
    if (!user.isLoggedIn) {
      triggerNotification("Please log in to manage your wishlist.");
      return;
    }
    const exists = user.wishlist.includes(product.id);
    let nextWishlist;
    if (exists) {
      nextWishlist = user.wishlist.filter(id => id !== product.id);
      triggerNotification(`Removed ${product.name} from favourites.`);
    } else {
      nextWishlist = [...user.wishlist, product.id];
      triggerNotification(`Saved ${product.name} inside your favourites.`);
    }
    setUser(prev => ({ ...prev, wishlist: nextWishlist }));
  };

  const onCheckoutSuccess = (orderData) => {
    const newOrder = {
      orderId: orderData.orderId,
      date: new Date().toISOString().split('T')[0],
      items: [...cart],
      subtotal: orderData.subtotal,
      tax: orderData.tax,
      shipping: orderData.shipping,
      total: orderData.total,
      status: "PROCESSING"
    };
    setUser(prev => ({
      ...prev,
      orders: [newOrder, ...prev.orders]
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
    const existing = cart.find(item => item.id === cartId);
    if (existing) {
      setCart(
        cart.map(item =>
          item.id === cartId ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([...cart, { id: cartId, product, selectedSize: size, quantity: 1 }]);
    }
    triggerNotification(`Added ${product.name} (US ${size}) to your bag.`);
  };

  const updateCartQty = (id, delta) => {
    setCart(
      cart
        .map(item => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter(item => item.quantity > 0)
    );
  };

  const removeCartItem = (id, name) => {
    setCart(cart.filter(item => item.id !== id));
    triggerNotification(`Removed ${name} from your bag.`);
  };

  const cartCount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  }, [cart]);

  // Clean the empty search token to correct navigation search hooks
  useEffect(() => {
    if (searchQuery === " ") {
      setSearchQuery("");
    }
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-brand-black text-brand-white selection:bg-brand-accent selection:text-white flex flex-col font-sans transition-colors duration-200">
      
      {/* EXQUISITE BRUTALIST LAB SPLASH SCREEN COMPONENT */}
      {showSplash && (
        <SplashScreen onComplete={() => setShowSplash(false)} />
      )}

      {/* Toast Notification HUD COMPONENT */}
      <ToastNotification message={notification} onClose={() => setNotification(null)} />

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
