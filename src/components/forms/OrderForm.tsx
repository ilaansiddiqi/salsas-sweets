"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const ORDER_TYPES = [
  "Pre-Order Pickup",
  "Custom Order",
  "Catering Inquiry",
] as const;

const inputClasses = cn(
  "w-full rounded-lg border border-brown/20 bg-cream-dark px-4 py-2.5 text-sm text-brown",
  "placeholder:text-brown-light/50",
  "transition-shadow duration-200",
  "focus:border-salsa-red focus:outline-none focus:ring-2 focus:ring-salsa-red/30"
);

export default function OrderForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    orderType: "",
    preferredDate: "",
    items: "",
    specialRequests: "",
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
          Order Request Received!
        </p>
        <p className="mt-2 text-brown-light">
          We&rsquo;ll review your request and get back to you within 24 hours
          with a confirmation and any details.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFormData({
              name: "",
              email: "",
              phone: "",
              orderType: "",
              preferredDate: "",
              items: "",
              specialRequests: "",
            });
          }}
          className="mt-4 text-sm font-medium text-salsa-red underline underline-offset-2 hover:text-salsa-red-dark"
        >
          Place another order
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* ── Contact Information ── */}
      <fieldset>
        <legend className="mb-4 font-heading text-lg font-bold text-brown">
          Contact Information
        </legend>
        <div className="space-y-4">
          {/* Name */}
          <div>
            <label
              htmlFor="order-name"
              className="mb-1.5 block text-sm font-semibold text-brown"
            >
              Name <span className="text-salsa-red">*</span>
            </label>
            <input
              id="order-name"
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
              htmlFor="order-email"
              className="mb-1.5 block text-sm font-semibold text-brown"
            >
              Email <span className="text-salsa-red">*</span>
            </label>
            <input
              id="order-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={inputClasses}
            />
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="order-phone"
              className="mb-1.5 block text-sm font-semibold text-brown"
            >
              Phone <span className="text-salsa-red">*</span>
            </label>
            <input
              id="order-phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="(555) 123-4567"
              className={inputClasses}
            />
          </div>
        </div>
      </fieldset>

      {/* ── Order Details ── */}
      <fieldset>
        <legend className="mb-4 font-heading text-lg font-bold text-brown">
          Order Details
        </legend>
        <div className="space-y-4">
          {/* Order Type */}
          <div>
            <label
              htmlFor="order-type"
              className="mb-1.5 block text-sm font-semibold text-brown"
            >
              Order Type <span className="text-salsa-red">*</span>
            </label>
            <select
              id="order-type"
              name="orderType"
              required
              value={formData.orderType}
              onChange={handleChange}
              className={cn(
                inputClasses,
                !formData.orderType && "text-brown-light/50"
              )}
            >
              <option value="" disabled>
                Select order type
              </option>
              {ORDER_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Preferred Date */}
          <div>
            <label
              htmlFor="order-date"
              className="mb-1.5 block text-sm font-semibold text-brown"
            >
              Preferred Date <span className="text-salsa-red">*</span>
            </label>
            <input
              id="order-date"
              name="preferredDate"
              type="date"
              required
              value={formData.preferredDate}
              onChange={handleChange}
              className={inputClasses}
            />
          </div>

          {/* Items / Details */}
          <div>
            <label
              htmlFor="order-items"
              className="mb-1.5 block text-sm font-semibold text-brown"
            >
              Items / Details <span className="text-salsa-red">*</span>
            </label>
            <textarea
              id="order-items"
              name="items"
              required
              rows={4}
              value={formData.items}
              onChange={handleChange}
              placeholder="List the items you'd like to order, quantities, flavors, etc."
              className={cn(inputClasses, "resize-y")}
            />
          </div>

          {/* Special Requests */}
          <div>
            <label
              htmlFor="order-special"
              className="mb-1.5 block text-sm font-semibold text-brown"
            >
              Special Requests{" "}
              <span className="text-brown-light text-xs">(optional)</span>
            </label>
            <textarea
              id="order-special"
              name="specialRequests"
              rows={3}
              value={formData.specialRequests}
              onChange={handleChange}
              placeholder="Allergies, dietary restrictions, custom decorations, etc."
              className={cn(inputClasses, "resize-y")}
            />
          </div>
        </div>
      </fieldset>

      {/* Submit */}
      <button
        type="submit"
        className={cn(
          "w-full rounded-lg bg-salsa-red px-6 py-3 text-sm font-semibold text-white",
          "transition-colors duration-200 hover:bg-salsa-red-dark",
          "focus:outline-none focus:ring-2 focus:ring-salsa-red focus:ring-offset-2"
        )}
      >
        Submit Order Request
      </button>
    </form>
  );
}
