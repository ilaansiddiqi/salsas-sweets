import { cn } from "@/lib/utils";

interface SectionDividerProps {
  className?: string;
}

export default function SectionDivider({ className }: SectionDividerProps) {
  return (
    <div
      className={cn("flex items-center justify-center py-8", className)}
      aria-hidden="true"
    >
      <div className="h-px w-24 bg-gold/40" />
      <div className="mx-4 text-gold text-xl">&#9830;</div>
      <div className="h-px w-24 bg-gold/40" />
    </div>
  );
}
