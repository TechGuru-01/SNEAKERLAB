import React, { useState } from "react";
import { LogIn, Mail, Facebook, Eye, EyeOff, AlertCircle } from "lucide-react";
import SocialLogin from "../../includes/authServices/SocialLogin.jsx";
import {registerUser} from "../../includes/authServices/signUpCredential.js";
import signupValidationHelper from "../../includes/authServices/signUpValidator.js";
import parseBackendErrors from "../../includes/authServices/signupBackendValidation.js";

export const SignupForm = ({
  onSignup,
  onSwitchToLogin,
  setActivePage,
  redirectTarget,
  setRedirectTarget,
  onAuthSuccess,
  setUser,
  onTriggerNotification,
}) => {
  const [errors, setErrors] = useState({});
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [shoeSize, setShoeSize] = useState("US 10.5");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors =
      signupValidationHelper(
        firstName,
        lastName,
        email,
        phone,
        address,
        password,
        confirmPassword,
      ) || {};

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsFormSubmitting(true);

    try {
      const data = await registerUser({
        first_name: firstName,
        last_name: lastName,
        email,
        shoeSize,
        phone,
        address,
        password,
        confirm_password: confirmPassword,
      });

      if (data && (data.success || data.user)) {
        if (setUser && data.user) {
          setUser({
            isLoggedIn: true,
            provider: data.user.provider || "credentials",
            name: data.user.name || `${firstName} ${lastName}`,
            email: data.user.email,
            phone: data.user.phone,
            address: data.user.address,
            size: data.user.size,
          });
        }

        if (onTriggerNotification) {
          onTriggerNotification(
            `Successfully registered as ${firstName}. Welcome!`,
          );
        }

        if (onAuthSuccess) onAuthSuccess(data.user);
      } else {
        const backendErrors = parseBackendErrors(data);
        setErrors(backendErrors);
      }
    } catch (error) {
      const backendErrors = parseBackendErrors(error);
      setErrors(backendErrors);
    } finally {
      setIsFormSubmitting(false);
    }
  };

  return (
    <SocialLogin
      setActivePage={setActivePage}
      redirectTarget={redirectTarget}
      setRedirectTarget={setRedirectTarget}
      onAuthSuccess={onAuthSuccess}
    >
      {({ loginWithGoogle, handleFacebookLogin, isLoading }) => (
        <div className="w-full max-w-4xl mx-auto px-6 py-8">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 text-xs text-left font-mono w-full"
          >
            {errors.general && (
              <div className="p-3 bg-red-500/10 border border-red-500 text-red-500 rounded flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errors.general}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* FIRST NAME */}
              <div>
                <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
                  FIRST NAME
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value);
                    if (errors.first_name || errors.firstName)
                      setErrors((prev) => ({
                        ...prev,
                        first_name: null,
                        firstName: null,
                      }));
                  }}
                  placeholder="ENTER FIRST NAME"
                  className={`w-full h-11 bg-brand-black border px-3 text-white outline-none transition-colors ${
                    errors.firstName || errors.first_name || errors.name
                      ? "border-red-500 bg-red-500/5"
                      : "border-brand-grey focus:border-brand-accent"
                  }`}
                />
                {(errors.firstName || errors.first_name || errors.name) && (
                  <p className="mt-1 text-red-500 text-[11px] font-medium flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {errors.firstName || errors.first_name || errors.name}
                    </span>
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
                  LAST NAME
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => {
                    setLastName(e.target.value);
                    if (errors.last_name || errors.lastName)
                      setErrors((prev) => ({
                        ...prev,
                        last_name: null,
                        lastName: null,
                      }));
                  }}
                  placeholder="ENTER LAST NAME"
                  className={`w-full h-11 bg-brand-black border px-3 text-white outline-none transition-colors ${
                    errors.lastName || errors.last_name
                      ? "border-red-500 bg-red-500/5"
                      : "border-brand-grey focus:border-brand-accent"
                  }`}
                />
                {(errors.lastName || errors.last_name) && (
                  <p className="mt-1 text-red-500 text-[11px] font-medium flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.lastName || errors.last_name}</span>
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email)
                    setErrors((prev) => ({ ...prev, email: null }));
                }}
                placeholder="ENTER EMAIL ADDRESS"
                className={`w-full h-11 bg-brand-black border px-3 text-white outline-none transition-colors ${
                  errors.email
                    ? "border-red-500 bg-red-500/5"
                    : "border-brand-grey focus:border-brand-accent"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-red-500 text-[11px] font-medium flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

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
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone)
                      setErrors((prev) => ({ ...prev, phone: null }));
                  }}
                  placeholder="+1 (555) 000-0000"
                  className={`w-full h-11 bg-brand-black border px-3 text-white outline-none transition-colors ${
                    errors.phone
                      ? "border-red-500 bg-red-500/5"
                      : "border-brand-grey focus:border-brand-accent"
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1 text-red-500 text-[11px] font-medium flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
                SHIPPING BASE ADDRESS
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  if (errors.address)
                    setErrors((prev) => ({ ...prev, address: null }));
                }}
                placeholder="ENTER DELIVERY BASE"
                className={`w-full h-11 bg-brand-black border px-3 text-white outline-none transition-colors ${
                  errors.address
                    ? "border-red-500 bg-red-500/5"
                    : "border-brand-grey focus:border-brand-accent"
                }`}
              />
              {errors.address && (
                <p className="mt-1 text-red-500 text-[11px] font-medium flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.address}</span>
                </p>
              )}
            </div>

            <div>
              <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
                PASSWORD
              </label>
              <div className="relative w-full">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password)
                      setErrors((prev) => ({ ...prev, password: null }));
                  }}
                  placeholder="••••••••"
                  className={`w-full h-11 bg-brand-black border pl-3 pr-10 text-white outline-none transition-colors ${
                    errors.password
                      ? "border-red-500 bg-red-500/5"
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

            <div>
              <label className="block text-[10px] uppercase text-brand-lightgrey/50 mb-1.5 font-bold">
                CONFIRM PASSWORD
              </label>
              <div className="relative w-full">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errors.confirmPassword)
                      setErrors((prev) => ({ ...prev, confirmPassword: null }));
                  }}
                  placeholder="••••••••"
                  className={`w-full h-11 bg-brand-black border pl-3 pr-10 text-white outline-none transition-colors ${
                    errors.confirmPassword
                      ? "border-red-500 bg-red-500/5"
                      : "border-brand-grey focus:border-brand-accent"
                  }`}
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
              {errors.confirmPassword && (
                <p className="mt-1 text-red-500 text-[11px] font-medium flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.confirmPassword}</span>
                </p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading || isFormSubmitting}
                className="w-full h-12 bg-white text-black hover:bg-brand-accent hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer font-bold flex items-center justify-center gap-2"
              >
                <LogIn size={14} />
                {isFormSubmitting ? "PROCESSING..." : "CREATE & AUTHENTICATE"}
              </button>
            </div>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-brand-grey/25 text-white"></div>
              <span className="flex-shrink mx-4 text-[8px] text-brand-lightgrey/40 uppercase font-bold tracking-widest font-mono">
                OR LOGIN INSTANTLY WITH
              </span>
              <div className="flex-grow border-t border-brand-grey/25 text-white"></div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <button
                type="button"
                disabled={isLoading || isFormSubmitting}
                onClick={loginWithGoogle}
                className="h-11 border border-brand-grey/25 text-white hover:border-brand-accent hover:text-brand-accent focus:border-brand-accent font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-mono bg-brand-black/20"
              >
                <Mail size={12} />
                {isLoading ? "LOADING..." : "GOOGLE"}
              </button>
              <button
                type="button"
                disabled={isLoading || isFormSubmitting}
                onClick={handleFacebookLogin}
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
        </div>
      )}
    </SocialLogin>
  );
};
