import React, { useState } from "react";
import { LogIn, Mail, Facebook } from "lucide-react";
import SocialLogin from "../../includes/SocialLogin";

export const SignupForm = ({
  onSignup,
  onSwitchToLogin,
  setActivePage,
  redirectTarget,
  setRedirectTarget,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [shoeSize, setShoeSize] = useState("US 10.5");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    onSignup({ name, email, shoeSize, phone, address, password });
  };

  return (
    <SocialLogin
      setActivePage={setActivePage}
      redirectTarget={redirectTarget}
      setRedirectTarget={setRedirectTarget}
    >
      {({ loginWithGoogle, handleFacebookLogin, isLoading }) => (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 text-xs text-left font-mono w-full"
        >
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
              CLIENT EMAIL ADDRESS
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="CLIENT_EMAIL@GMAIL.COM"
              className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent px-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
              PASSWORD
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="*********"
              className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent px-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
              CONFIRM PASSWORD
            </label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="*********"
              className="w-full h-11 bg-brand-black border border-brand-grey focus:border-brand-accent px-3 text-white outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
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

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-brand-grey/25 text-white"></div>
            <span className="flex-shrink mx-4 text-[8px] text-brand-lightgrey/40 uppercase font-bold tracking-widest font-mono">
              OR QUICK SIGN UP WITH
            </span>
            <div className="flex-grow border-t border-brand-grey/25 text-white"></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled={isLoading}
              onClick={() => loginWithGoogle({ shoeSize, phone, address })}
              className="h-11 border border-brand-grey/25 text-white hover:border-brand-accent hover:text-brand-accent focus:border-brand-accent font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-mono bg-brand-black/20"
            >
              <Mail size={12} />
              {isLoading ? "LOADING..." : "GOOGLE"}
            </button>
            <button
              type="button"
              disabled={isLoading}
              onClick={() => handleFacebookLogin({ shoeSize, phone, address })}
              className="h-11 border border-brand-grey/25 text-white hover:border-blue-500 hover:text-blue-400 focus:border-blue-500 font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-mono bg-brand-black/20"
            >
              <Facebook size={12} />
              {isLoading ? "LOADING..." : "FACEBOOK"}
            </button>
          </div>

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
      )}
    </SocialLogin>
  );
};
