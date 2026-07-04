import React, { useState } from "react";
import { LogIn, Mail, Facebook, Eye, EyeOff } from "lucide-react";
import SocialLogin from "../../includes/SocialLogin";

export const SignupForm = ({
  onSignup,
  onSwitchToLogin,
  setActivePage,
  redirectTarget,
  setRedirectTarget,
  onAuthSuccess, // ✅ 1. ADDED THIS PROP
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [shoeSize, setShoeSize] = useState("US 10.5");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPasswordError("");

    if (password !== confirmPassword) {
      setPasswordError("PASSWORDS DO NOT MATCH");
      return;
    }

    if (password.length < 6) {
      setPasswordError("PASSWORD MUST BE AT LEAST 6 CHARACTERS");
      return;
    }

    setIsFormSubmitting(true);

    try {
      // Execute separate file API logic
      const data = await registerUser({
        name,
        email,
        shoeSize,
        phone,
        address,
        password,
      });

      if (data && data.success) {
        // Run successful auth context updates if required locally
        if (setUser && data.user) {
          setUser({
            isLoggedIn: true,
            provider: data.user.provider || "credentials",
            name: data.user.name,
            email: data.user.email,
            phone: data.user.phone,
            address: data.user.address,
            size: data.user.size,
          });
        }

        if (onTriggerNotification) {
          onTriggerNotification(
            `Successfully authenticated as ${data.user.email}. Welcome!`,
          );
        }

        // Execute global navigation hooks if they exist
        if (onAuthSuccess) onAuthSuccess(data.user);
      } else {
        if (onTriggerNotification) {
          onTriggerNotification(
            `Authentication failed: ${data?.message || "Unknown error"}`,
          );
        }
      }
    } catch (error) {
      if (onTriggerNotification) {
        onTriggerNotification("Server error. Please try again later.");
      }
    } finally {
      setIsFormSubmitting(false);
    }
  };
  return (
    <SocialLogin
      setActivePage={setActivePage}
      redirectTarget={redirectTarget}
      setRedirectTarget={setRedirectTarget}
      onAuthSuccess={onAuthSuccess} // ✅ 2. PASSED IT DOWN HERE
    >
      {({ loginWithGoogle, handleFacebookLogin, isLoading }) => (
        <div className="w-full max-w-4xl mx-auto px-6 py-8">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 text-xs text-left font-mono w-full"
          >
            {passwordError && (
              <div className="p-3 bg-red-900/20 border border-red-500 text-red-400 text-[10px] font-bold uppercase tracking-wider transition-all">
                ⚠️ {passwordError}
              </div>
            )}

            {/* Primary Details Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
                  FULL NAME
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="ENTER FULL NAME"
                  className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent px-3 text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER EMAIL ADDRESS"
                  className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent px-3 text-white outline-none"
                />
              </div>
            </div>

            {/* Password Field */}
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

            {/* Confirm Password Field */}
            <div>
              <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
                CONFIRM PASSWORD
              </label>
              <div className="relative w-full">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent pl-3 pr-10 text-white outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-lightgrey/40 hover:text-white transition-colors cursor-pointer"
                  tabIndex="-1"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={14} />
                  ) : (
                    <Eye size={14} />
                  )}
                </button>
              </div>
            </div>

            {/* Preferences Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
                  PREFERRED SIZE
                </label>
                <select
                  value={shoeSize}
                  onChange={(e) => setShoeSize(e.target.value)}
                  className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent px-2 text-white outline-none cursor-pointer"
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
                  CONTACT PHONE
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent px-3 text-white outline-none"
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
                SHIPPING BASE ADDRESS
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="ENTER DELIVERY BASE"
                className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent px-3 text-white outline-none"
              />
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-white text-black hover:bg-brand-accent hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer font-bold flex items-center justify-center gap-2"
              >
                <LogIn size={14} />
                CREATE & AUTHENTICATE
              </button>
            </div>

            {/* Divider */}
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-brand-grey/25 text-white"></div>
              <span className="flex-shrink mx-4 text-[8px] text-brand-lightgrey/40 uppercase font-bold tracking-widest font-mono">
                OR LOGIN INSTANTLY WITH
              </span>
              <div className="flex-grow border-t border-brand-grey/25 text-white"></div>
            </div>

            {/* Social Oauth */}
            <div className="grid grid-cols-2 gap-5">
              <button
                type="button"
                disabled={isLoading}
                onClick={loginWithGoogle}
                className="h-11 border border-brand-grey/25 text-white hover:border-brand-accent hover:text-brand-accent focus:border-brand-accent font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-mono bg-brand-black/20"
              >
                <Mail size={12} />
                {isLoading ? "LOADING..." : "GOOGLE"}
              </button>
              <button
                type="button"
                disabled={isLoading}
                onClick={handleFacebookLogin}
                className="h-11 border border-brand-grey/25 text-white hover:border-blue-500 hover:text-blue-400 focus:border-blue-500 font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-mono bg-brand-black/20"
              >
                <Facebook size={12} />
                {isLoading ? "LOADING..." : "FACEBOOK"}
              </button>
            </div>

            {/* Navigation Link */}
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={onSwitchToLogin}
                className="text-[10px] text-brand-accent hover:underline font-bold uppercase tracking-wider cursor-pointer"
              >
                Already registered? Authenticate Client
              </button>
            </div>
          </form>
        </div>
      )}
    </SocialLogin>
  );
};
