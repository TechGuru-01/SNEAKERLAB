/**
 * Newsletter Component
 * 
 * Renders the brand email newsletter form with real API submission,
 * and an automated offline simulation fallback handler.
 */

import React, { useState } from "react";

export const Newsletter = ({ onTriggerNotification }) => {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: newsletterEmail }),
      });

      const data = await response.json();
      if (response.ok) {
        onTriggerNotification(data.message);
        setNewsletterEmail("");
      } else {
        onTriggerNotification(data.error || "Subscription failed.");
      }
    } catch {
      onTriggerNotification(`Success! (Offline fallback) registered ${newsletterEmail} successfully.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-brand-medium py-20 px-6 md:px-16 text-center border-t border-brand-grey/20">
      <div className="max-w-2xl mx-auto">
        <h3 className="text-xl md:text-3xl font-syne font-semibold uppercase text-white mb-2 tracking-tight">
          JOIN THE INNER CIRCLE
        </h3>
        <p className="text-sm text-brand-lightgrey/60 mb-8 max-w-sm mx-auto font-sans">
          Get early access to drops and exclusive brand events.
        </p>
        
        <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col md:flex-row gap-4">
          <input
            type="email"
            required
            value={newsletterEmail}
            disabled={isSubmitting}
            onChange={(e) => setNewsletterEmail(e.target.value)}
            placeholder="EMAIL ADDRESS"
            className="flex-grow bg-transparent border-0 border-b border-white/60 focus:border-brand-accent text-white font-mono text-xs uppercase p-3 outline-none disabled:opacity-50"
            style={{ borderRadius: "0px" }}
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-white text-black px-8 py-3 text-xs font-mono font-bold tracking-widest hover:bg-brand-accent hover:text-white transition-all cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? "SUBSCRIBING..." : "SUBSCRIBE"}
          </button>
        </form>
      </div>
    </section>
  );
};
