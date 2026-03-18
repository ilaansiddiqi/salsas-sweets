"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const SUBJECT_OPTIONS = [
  "General Inquiry",
  "Custom Order",
  "Catering",
  "Wholesale",
  "Feedback",
  "Other",
] as const;

const inputClasses = cn(
  "w-full rounded-lg border border-brown/20 bg-cream-dark px-4 py-2.5 text-sm text-brown",
  "placeholder:text-brown-light/50",
  "transition-shadow duration-200",
  "focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
);

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-gold/30 bg-cream p-8 text-center">
        <p className="font-heading text-2xl font-bold text-brown">
          Message Sent!
        </p>
        <p className="mt-2 text-brown-light">
          Thanks for reaching out. We&rsquo;ll get back to you within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFormData({
              name: "",
              email: "",
              phone: "",
              subject: "",
              message: "",
            });
          }}
          className="mt-4 text-sm font-medium text-salsa-red underline underline-offset-2 hover:text-salsa-red-dark"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div>
        <label
          htmlFor="contact-name"
          className="mb-1.5 block text-sm font-semibold text-brown"
        >
          Name <span className="text-salsa-red">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="Your full name"
          className={inputClasses}
        />
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="contact-email"
          className="mb-1.5 block text-sm font-semibold text-brown"
        >
          Email <span className="text-salsa-red">*</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
          className={inputClasses}
        />
      </div>

      {/* Phone (optional) */}
      <div>
        <label
          htmlFor="contact-phone"
          className="mb-1.5 block text-sm font-semibold text-brown"
        >
          Phone <span className="text-brown-light text-xs">(optional)</span>
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          placeholder="(555) 123-4567"
          className={inputClasses}
        />
      </div>

      {/* Subject */}
      <div>
        <label
          htmlFor="contact-subject"
          className="mb-1.5 block text-sm font-semibold text-brown"
        >
          Subject <span className="text-salsa-red">*</span>
        </label>
        <select
          id="contact-subject"
          name="subject"
          required
          value={formData.subject}
          onChange={handleChange}
          className={cn(inputClasses, !formData.subject && "text-brown-light/50")}
        >
          <option value="" disabled>
            Select a subject
          </option>
          {SUBJECT_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-semibold text-brown"
        >
          Message <span className="text-salsa-red">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us what's on your mind..."
          className={cn(inputClasses, "resize-y")}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className={cn(
          "w-full rounded-lg bg-salsa-red px-6 py-3 text-sm font-semibold text-white",
          "transition-colors duration-200 hover:bg-salsa-red-dark",
          "focus:outline-none focus:ring-2 focus:ring-salsa-red focus:ring-offset-2"
        )}
      >
        Send Message
      </button>
    </form>
  );
}
