import type { PopUpEvent } from "@/types";
import { cn } from "@/lib/utils";

export default function EventCard({ event }: { event: PopUpEvent }) {
  const eventDate = new Date(event.date);
  const dayNumber = eventDate.getDate();
  const monthShort = eventDate.toLocaleDateString("en-US", { month: "short" });
  const weekday = eventDate.toLocaleDateString("en-US", { weekday: "short" });

  return (
    <div
      className={cn(
        "relative flex gap-5 overflow-hidden rounded-2xl bg-white p-5 shadow-md",
        "transition-all duration-300 ease-out hover:shadow-lg",
        event.featured && "border-2 border-gold"
      )}
    >
      {/* Featured badge */}
      {event.featured && (
        <span className="absolute top-3 right-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
          Featured
        </span>
      )}

      {/* Calendar date block */}
      <div
        className={cn(
          "flex h-20 w-20 flex-shrink-0 flex-col items-center justify-center rounded-xl",
          event.featured
            ? "bg-gold text-white"
            : "bg-cream-dark text-brown"
        )}
      >
        <span className="text-xs font-semibold uppercase tracking-wider">
          {monthShort}
        </span>
        <span className="font-heading text-3xl font-bold leading-none">
          {dayNumber}
        </span>
        <span className="text-xs font-medium uppercase">{weekday}</span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col">
        <h3 className="font-heading text-lg font-bold text-brown">
          {event.name}
        </h3>

        {/* Time & Location */}
        <div className="mt-1 space-y-0.5 text-sm text-brown-light">
          <p className="flex items-center gap-1.5">
            <span aria-hidden="true" className="text-salsa-red">&#9716;</span>
            {event.time}
          </p>
          <p className="flex items-center gap-1.5">
            <span aria-hidden="true" className="text-salsa-red">&#9906;</span>
            {event.location}
          </p>
          <p className="pl-5 text-xs text-brown-light/70">{event.address}</p>
        </div>

        {/* Description */}
        <p className="mt-2 line-clamp-2 text-sm text-brown-light">
          {event.description}
        </p>
      </div>
    </div>
  );
}
