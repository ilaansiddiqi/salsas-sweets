import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import { formatPrice, cn } from "@/lib/utils";

const categoryColors: Record<Product["category"], string> = {
  cookies: "bg-gold text-white",
  cakes: "bg-salsa-red text-white",
  pastries: "bg-teal text-white",
  seasonal: "bg-sage text-white",
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-md",
        "transition-all duration-300 ease-out",
        "hover:scale-[1.02] hover:shadow-xl"
      )}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Category badge */}
        <span
          className={cn(
            "absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
            categoryColors[product.category]
          )}
        >
          {product.category}
        </span>
        {product.featured && (
          <span className="absolute top-3 right-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-bold text-brown">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-brown-light">
          {product.description}
        </p>

        {/* Tags */}
        {product.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-cream-dark px-2.5 py-0.5 text-xs font-medium text-brown-light"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Price + CTA */}
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="font-heading text-xl font-bold text-salsa-red">
            {formatPrice(product.price)}
          </span>
          <Link
            href="/order"
            className={cn(
              "inline-flex items-center rounded-full bg-salsa-red px-4 py-2 text-sm font-semibold text-white",
              "transition-colors duration-200 hover:bg-salsa-red-dark",
              "focus:outline-none focus:ring-2 focus:ring-salsa-red focus:ring-offset-2"
            )}
          >
            Add to Order
          </Link>
        </div>
      </div>
    </div>
  );
}
