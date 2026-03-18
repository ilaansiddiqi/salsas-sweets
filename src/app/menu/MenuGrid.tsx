"use client";

import { useState } from "react";
import type { Product } from "@/types";
import ProductCard from "@/components/cards/ProductCard";
import { cn } from "@/lib/utils";

type Category = "all" | Product["category"];

const categories: { label: string; value: Category }[] = [
  { label: "All", value: "all" },
  { label: "Cookies", value: "cookies" },
  { label: "Cakes", value: "cakes" },
  { label: "Pastries", value: "pastries" },
  { label: "Seasonal", value: "seasonal" },
];

interface MenuGridProps {
  products: Product[];
}

export default function MenuGrid({ products }: MenuGridProps) {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filtered =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Filter tabs */}
      <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={cn(
              "rounded-full px-6 py-2.5 text-sm font-semibold font-body tracking-wide transition-all duration-200 cursor-pointer",
              "focus:outline-none focus:ring-2 focus:ring-salsa-red focus:ring-offset-2",
              activeCategory === cat.value
                ? "bg-salsa-red text-white shadow-md"
                : "bg-cream text-brown hover:bg-cream-dark"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Product count */}
      <p className="mb-8 text-center text-sm text-brown-light font-body">
        Showing {filtered.length} {filtered.length === 1 ? "item" : "items"}
        {activeCategory !== "all" && (
          <> in <span className="font-semibold text-brown capitalize">{activeCategory}</span></>
        )}
      </p>

      {/* Product grid */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-lg text-brown-light font-body">
            No items found in this category yet. Check back soon!
          </p>
        </div>
      )}
    </>
  );
}
