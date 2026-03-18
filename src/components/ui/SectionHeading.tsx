import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  heading,
  subtitle,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("text-center max-w-3xl mx-auto", className)}>
      {eyebrow && (
        <p className="font-accent text-gold uppercase tracking-[0.2em] text-sm mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-brown font-bold leading-tight">
        {heading}
      </h2>
      {subtitle && (
        <p className="mt-4 text-brown-light text-lg sm:text-xl font-body leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
