import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
  tags: string[];
  readTime: string;
}

export default function BlogCard({
  slug,
  title,
  excerpt,
  date,
  author,
  image,
  tags,
  readTime,
}: BlogCardProps) {
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Link
      href={`/blog/${slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md",
        "transition-all duration-300 ease-out",
        "hover:scale-[1.01] hover:shadow-xl",
        "focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2"
      )}
    >
      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Meta */}
        <div className="flex items-center gap-3 text-xs text-brown-light">
          <time dateTime={date}>{formattedDate}</time>
          <span aria-hidden="true">&middot;</span>
          <span>{readTime}</span>
        </div>

        {/* Title */}
        <h3 className="mt-2 font-heading text-lg font-bold text-brown transition-colors group-hover:text-salsa-red">
          {title}
        </h3>

        {/* Excerpt */}
        <p className="mt-1 line-clamp-2 text-sm text-brown-light">
          {excerpt}
        </p>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-cream-dark px-2.5 py-0.5 text-xs font-medium text-brown-light"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Author */}
        <p className="mt-auto pt-4 text-sm font-medium text-brown">
          By {author}
        </p>
      </div>
    </Link>
  );
}
