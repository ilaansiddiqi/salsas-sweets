import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { blogPosts } from "@/data/blog-posts";
import { createMetadata } from "@/lib/metadata";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import Container from "@/components/ui/Container";
import JsonLd from "@/components/seo/JsonLd";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return createMetadata({
      title: "Post Not Found",
      description: "This blog post could not be found.",
      path: "/blog",
    });
  }

  return createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
  });
}

function renderContent(content: string) {
  const blocks = content.split("\n\n");

  return blocks.map((block, index) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith("## ")) {
      return (
        <h2
          key={index}
          className="mt-10 mb-4 font-heading text-2xl font-bold text-brown sm:text-3xl"
        >
          {trimmed.replace("## ", "")}
        </h2>
      );
    }

    // Handle markdown-style bold, italic, and links within paragraphs
    const formattedText = trimmed
      .split(/(\*\*.*?\*\*|\*.*?\*)/)
      .map((segment, i) => {
        if (segment.startsWith("**") && segment.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-brown">
              {segment.slice(2, -2)}
            </strong>
          );
        }
        if (segment.startsWith("*") && segment.endsWith("*")) {
          return <em key={i}>{segment.slice(1, -1)}</em>;
        }
        return segment;
      });

    // Check if it's a list block (lines starting with -)
    if (trimmed.startsWith("- ")) {
      const items = trimmed.split("\n").filter((line) => line.startsWith("- "));
      return (
        <ul key={index} className="mt-4 mb-4 space-y-2 pl-6 list-disc text-brown-light">
          {items.map((item, i) => {
            const itemText = item.replace(/^- /, "");
            const formattedItem = itemText
              .split(/(\*\*.*?\*\*|\*.*?\*)/)
              .map((seg, j) => {
                if (seg.startsWith("**") && seg.endsWith("**")) {
                  return (
                    <strong key={j} className="font-semibold text-brown">
                      {seg.slice(2, -2)}
                    </strong>
                  );
                }
                if (seg.startsWith("*") && seg.endsWith("*")) {
                  return <em key={j}>{seg.slice(1, -1)}</em>;
                }
                return seg;
              });
            return (
              <li key={i} className="leading-relaxed">
                {formattedItem}
              </li>
            );
          })}
        </ul>
      );
    }

    return (
      <p key={index} className="mt-4 text-lg leading-relaxed text-brown-light font-body">
        {formattedText}
      </p>
    );
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${post.image}`,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/brand/logo.jpg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
    keywords: post.tags.join(", "),
  };

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: post.title, href: `/blog/${post.slug}` },
        ]}
      />
      <JsonLd data={blogPostingJsonLd} />

      <article className="py-12 sm:py-20">
        <Container className="max-w-4xl">
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-light transition-colors mb-8"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            Back to The Sweet Dispatch
          </Link>

          {/* Hero Image */}
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl mb-8">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          {/* Post Header */}
          <header className="mb-10">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-cream-dark px-3 py-1 text-xs font-medium text-brown-light uppercase tracking-wide"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brown leading-tight">
              {post.title}
            </h1>

            {/* Meta */}
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-brown-light">
              <span className="font-medium text-brown">{post.author}</span>
              <span aria-hidden="true" className="text-gold">
                &middot;
              </span>
              <time dateTime={post.date}>{formattedDate}</time>
              <span aria-hidden="true" className="text-gold">
                &middot;
              </span>
              <span>{post.readTime}</span>
            </div>
          </header>

          {/* Post Content */}
          <div className="prose-salsa">{renderContent(post.content)}</div>

          {/* Footer Divider & Back Link */}
          <div className="mt-16 pt-8 border-t border-cream-dark">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-light transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
              Back to The Sweet Dispatch
            </Link>
          </div>
        </Container>
      </article>
    </>
  );
}
