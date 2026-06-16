/**
 * LoginForm Component
 *
 * Renders the secure authentication form for Sneaker Lab clients.
 * Supports authentication via credentials (email + name) as well as
 * quick third-party social integrations (Google, Facebook).
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { LogIn, Mail, Facebook } from "lucide-react";
import SocialLogin from "../../includes/SocialLogin";

export const LoginForm = ({
  onLogin,
  onSocialLogin,
  onSwitchToSignup,
  setActivePage, // Added missing prop
  redirectTarget, // Added missing prop
  setRedirectTarget, // Added missing prop
}) => {
  // Fixed: Initialized with empty strings instead of hardcoded credentials
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ name, email });
  };

  return (
    <SocialLogin
      setActivePage={setActivePage}
      redirectTarget={redirectTarget}
      setRedirectTarget={setRedirectTarget}
    >
      {({ loginWithGoogle, handleFacebookLogin, isLoading }) => (
        <motion.form
          key="login-form"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 10 }}
          transition={{ duration: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-5 text-xs text-left font-mono"
        >
          <div>
            <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
              CLIENT EMAIL ADDRESS
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="YOUR_EMAIL@GMAIL.COM"
              className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent px-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
              FULL NAME
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="YOUR NAME"
              className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent px-3 text-white outline-none"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading} // Good UX: Disable button while third-party auth is loading
              className="w-full h-12 bg-white text-black hover:bg-brand-accent hover:text-white transition-all cursor-pointer font-bold flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <LogIn size={14} />
              {isLoading ? "AUTHENTICATING..." : "AUTHENTICATE NOW"}
            </button>
          </div>

          {/* Divider Line */}
          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-brand-grey/25 text-white"></div>
            <span className="flex-shrink mx-4 text-[8px] text-brand-lightgrey/40 uppercase font-bold tracking-widest font-mono">
              OR QUICK LOG IN WITH
            </span>
            <div className="flex-grow border-t border-brand-grey/25 text-white"></div>
          </div>

          {/* Third-party buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled={isLoading}
              onClick={() => loginWithGoogle({ email, name })}
              className="h-11 border border-brand-grey/25 text-white hover:border-brand-accent hover:text-brand-accent focus:border-brand-accent font-bold transition-all cursor-pointer flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-mono bg-brand-black/20 disabled:opacity-50"
            >
              <Mail size={12} />
              GOOGLE
            </button>
            <button
              type="button"
              disabled={isLoading}
              onClick={() => handleFacebookLogin({ email, name })}
              className="h-11 border border-brand-grey/25 text-white hover:border-blue-500 hover:text-blue-400 focus:border-blue-500 font-bold transition-all cursor-pointer flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-mono bg-brand-black/20 disabled:opacity-50"
            >
              <Facebook size={12} />
              FACEBOOK
            </button>
          </div>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={onSwitchToSignup}
              className="text-[10px] text-brand-accent hover:underline font-bold uppercase tracking-wider cursor-pointer"
            >
              Don't have credentials? Register Profile
            </button>
          </div>
        </motion.form>
      )}
    </SocialLogin>
  );
};
