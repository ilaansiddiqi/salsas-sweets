import type { Testimonial } from "@/types";
import { cn } from "@/lib/utils";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={cn(
            "text-lg",
            i < rating ? "text-gold" : "text-cream-dark"
          )}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function TestimonialCard({
  testimonial,
}: {
  testimonial: Testimonial;
}) {
  return (
    <div className="relative flex flex-col rounded-2xl border border-gold/30 bg-cream p-6 shadow-sm">
      {/* Decorative quote mark */}
      <span
        className="pointer-events-none absolute -top-2 left-5 font-heading text-6xl leading-none text-gold/20 select-none"
        aria-hidden="true"
      >
        &ldquo;
      </span>

      {/* Stars */}
      <StarRating rating={testimonial.rating} />

      {/* Quote */}
      <blockquote className="mt-4 flex-1 font-accent text-base leading-relaxed text-brown italic">
        &ldquo;{testimonial.text}&rdquo;
      </blockquote>

      {/* Attribution */}
      <div className="mt-5 border-t border-gold/20 pt-4">
        <p className="font-semibold text-brown">{testimonial.name}</p>
        {testimonial.location && (
          <p className="text-sm text-brown-light">{testimonial.location}</p>
        )}
        {testimonial.product && (
          <p className="mt-1 text-sm text-gold">
            Ordered: {testimonial.product}
          </p>
        )}
      </div>
    </div>
  );
}
