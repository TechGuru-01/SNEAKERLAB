import React, { useState } from "react";
import { motion } from "motion/react";
import { LogIn, Mail, Facebook, Eye, EyeOff } from "lucide-react";
import SocialLogin from "../../includes/auth/SocialLogin";
import { loginUser } from "../../includes/auth/LoginCredentials";
import loginValidationHelper from "../../includes/auth/LoginValidator";
import { object } from "motion/react-client";

export const LoginForm = ({ onLogin, onSwitchToSignup }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = loginValidationHelper(username, password) || {};
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsFormSubmitting(true);

    try {
      const data = await loginUser({
        username: username,
        password: password,
      });
    } catch (error) {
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
    <SocialLogin onAuthSuccess={onLogin}>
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
              CLIENT USERNAME
            </label>
            <input
              type="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="JOHN DOE"
              className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent px-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
              PASSWORD
            </label>
            <div className="relative w-full">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent pl-3 pr-10 text-white outline-none"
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
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-white text-black hover:bg-brand-accent hover:text-white transition-all cursor-pointer font-bold flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <LogIn size={14} />
              {isLoading ? "AUTHENTICATING..." : "AUTHENTICATE NOW"}
            </button>
          </div>

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-brand-grey/25 text-white"></div>
            <span className="flex-shrink mx-4 text-[8px] text-brand-lightgrey/40 uppercase font-bold tracking-widest font-mono">
              OR QUICK LOG IN WITH
            </span>
            <div className="flex-grow border-t border-brand-grey/25 text-white"></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled={isLoading}
              onClick={() => loginWithGoogle()}
              className="h-11 border border-brand-grey/25 text-white hover:border-brand-accent hover:text-brand-accent focus:border-brand-accent font-bold transition-all cursor-pointer flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-mono bg-brand-black/20 disabled:opacity-50"
            >
              <Mail size={12} />
              GOOGLE
            </button>
            <button
              type="button"
              disabled={isLoading}
              onClick={() => handleFacebookLogin()}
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
