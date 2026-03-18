"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl bg-cream border border-gold/30 p-6 text-center">
        <p className="font-heading text-lg font-bold text-brown">
          You&rsquo;re in!
        </p>
        <p className="mt-1 text-sm text-brown-light">
          Thanks for subscribing. Sweet updates are on the way.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 sm:flex-row sm:items-end"
    >
      <div className="flex-1">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email for sweet updates"
          className={cn(
            "w-full rounded-full border border-brown/20 bg-white px-5 py-3 text-sm text-brown",
            "placeholder:text-brown-light/50",
            "transition-shadow duration-200",
            "focus:border-salsa-red focus:outline-none focus:ring-2 focus:ring-salsa-red/30"
          )}
        />
      </div>
      <button
        type="submit"
        className={cn(
          "inline-flex items-center justify-center rounded-full bg-salsa-red px-6 py-3 text-sm font-semibold text-white",
          "transition-colors duration-200 hover:bg-salsa-red-dark",
          "focus:outline-none focus:ring-2 focus:ring-salsa-red focus:ring-offset-2"
        )}
      >
        Subscribe
      </button>
    </form>
  );
}
