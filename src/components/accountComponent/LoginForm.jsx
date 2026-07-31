// components/auth/LoginForm.jsx

import React, { useState } from "react";
import { motion } from "motion/react";
import { LogIn, Mail, Facebook, Eye, EyeOff, AlertCircle } from "lucide-react";
import  SocialLogin  from "../../includes/authServices/SocialLogin.jsx";
import { loginUser } from "../../includes/authServices/LoginCredentials";
import loginValidationHelper from "../../includes/authServices/LoginValidator";

export const LoginForm = ({
  onLogin,
  onSwitchToSignup,
  onTriggerNotification,
}) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Client-side Validation Check
    const validationErrors = loginValidationHelper(username, password) || {};

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsFormSubmitting(true);

    try {
      // 2. Call Backend API (Express session cookie will automatically be set by backend)
      const data = await loginUser({
        username: username,
        password: password,
      });

      if (data && data.success) {
        // 💡 Directly pass user object to parent state (No LocalStorage)
        if (onLogin) onLogin(data.user);

        if (onTriggerNotification) {
          const userDisplayName = data.user?.first_name || username;
          onTriggerNotification(`Welcome back, ${userDisplayName}!`);
        }
      } else {
        if (onTriggerNotification) {
          onTriggerNotification(data?.message || "Invalid credentials.");
        }
      }
    } catch (error) {
      console.error("Login Error:", error);
      if (onTriggerNotification) {
        onTriggerNotification(
          error.message || "Server error. Please try again later.",
        );
      }
    } finally {
      setIsFormSubmitting(false);
    }
  };

  return (
    <SocialLogin
      onAuthSuccess={(user) => {
        // 💡 Pass authenticated social user to parent state directly
        if (onLogin) onLogin(user);
      }}
    >
      {({ loginWithGoogle, handleFacebookLogin, isLoading = false }) => (
        <motion.form
          key="login-form"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 10 }}
          transition={{ duration: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-5 text-xs text-left font-mono"
        >
          {/* USERNAME FIELD */}
          <div>
            <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
              CLIENT USERNAME
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="JOHN DOE"
              className={`w-full h-11 bg-brand-black border px-3 text-white outline-none transition-colors ${
                errors.username || errors.user
                  ? "border-red-500"
                  : "border-brand-grey focus:border-brand-accent"
              }`}
            />
            {(errors.username || errors.user) && (
              <p className="mt-1 text-red-500 text-[11px] font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.username || errors.user}</span>
              </p>
            )}
          </div>

          {/* PASSWORD FIELD */}
          <div>
            <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
              PASSWORD
            </label>
            <div className="relative w-full">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full h-11 bg-brand-black border pl-3 pr-10 text-white outline-none transition-colors ${
                  errors.password
                    ? "border-red-500"
                    : "border-brand-grey focus:border-brand-accent"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-lightgrey/40 hover:text-white transition-colors cursor-pointer"
                tabIndex="-1"
              >
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-red-500 text-[11px] font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.password}</span>
              </p>
            )}
          </div>

          {/* SUBMIT BUTTON */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isFormSubmitting}
              className="w-full h-12 bg-white text-black hover:bg-brand-accent hover:text-white transition-all cursor-pointer font-bold flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <LogIn size={14} />
              {isFormSubmitting ? "AUTHENTICATING..." : "AUTHENTICATE NOW"}
            </button>
          </div>

          {/* DIVIDER */}
          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-brand-grey/25 text-white"></div>
            <span className="flex-shrink mx-4 text-[8px] text-brand-lightgrey/40 uppercase font-bold tracking-widest font-mono">
              OR QUICK LOG IN WITH
            </span>
            <div className="flex-grow border-t border-brand-grey/25 text-white"></div>
          </div>

          {/* OAUTH BUTTONS */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled={isLoading || isFormSubmitting}
              onClick={() => loginWithGoogle && loginWithGoogle()}
              className="h-11 border border-brand-grey/25 text-white hover:border-brand-accent hover:text-brand-accent focus:border-brand-accent font-bold transition-all cursor-pointer flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-mono bg-brand-black/20 disabled:opacity-50"
            >
              <Mail size={12} />
              GOOGLE
            </button>
            <button
              type="button"
              disabled={isLoading || isFormSubmitting}
              onClick={() => handleFacebookLogin && handleFacebookLogin()}
              className="h-11 border border-brand-grey/25 text-white hover:border-blue-500 hover:text-blue-400 focus:border-blue-500 font-bold transition-all cursor-pointer flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-mono bg-brand-black/20 disabled:opacity-50"
            >
              <Facebook size={12} />
              FACEBOOK
            </button>
          </div>

          {/* SWITCH TO SIGNUP */}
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
