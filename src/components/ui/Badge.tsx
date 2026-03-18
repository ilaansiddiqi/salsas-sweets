import { cn } from "@/lib/utils";

type BadgeColor =
  | "red"
  | "gold"
  | "sage"
  | "teal"
  | "coral"
  | "brown"
  | "yellow";

interface BadgeProps {
  children: React.ReactNode;
  color?: BadgeColor;
  className?: string;
}

const colorStyles: Record<BadgeColor, string> = {
  red: "bg-salsa-red/10 text-salsa-red",
  gold: "bg-gold/15 text-gold",
  sage: "bg-sage/15 text-sage",
  teal: "bg-teal/15 text-teal",
  coral: "bg-coral/15 text-coral",
  brown: "bg-brown/10 text-brown",
  yellow: "bg-yellow/20 text-brown",
};

export default function Badge({
  children,
  color = "red",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-3 py-1 text-xs font-semibold font-body tracking-wide",
        colorStyles[color],
        className
      )}
    >
      {children}
    </span>
  );
}
