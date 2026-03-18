import { createMetadata } from "@/lib/metadata";
import { blogPosts } from "@/data/blog-posts";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import BlogCard from "@/components/cards/BlogCard";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata = createMetadata({
  title: "Blog",
  description:
    "Stories, tips, and tales from the Salsa's Sweets kitchen. Discover the flavors, spices, and inspirations behind our bold, handcrafted desserts.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
        ]}
      />

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Stories, Tips & Tales from the Kitchen"
            heading="The Sweet Dispatch"
            subtitle="Behind every recipe is a story worth telling. Pull up a chair, grab a cookie, and stay awhile."
          />

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <BlogCard
                key={post.slug}
                slug={post.slug}
                title={post.title}
                excerpt={post.excerpt}
                date={post.date}
                author={post.author}
                image={post.image}
                tags={post.tags}
                readTime={post.readTime}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
