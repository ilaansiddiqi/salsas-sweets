import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDivider from "@/components/ui/SectionDivider";
import Button from "@/components/ui/Button";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import JsonLd from "@/components/seo/JsonLd";
import { products } from "@/data/products";
import { SITE_URL, SITE_NAME } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import MenuGrid from "./MenuGrid";

export const metadata: Metadata = createMetadata({
  title: "The Royal Menu",
  description:
    "Explore our bold, handcrafted sweets — cookies, cakes, pastries, and seasonal creations infused with Bangladeshi spices and global flavors.",
  path: "/menu",
});

const productJsonLdItems = products.map((product) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.name,
  description: product.description,
  image: `${SITE_URL}${product.image}`,
  offers: {
    "@type": "Offer",
    price: product.price.toFixed(2),
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    seller: {
      "@type": "Organization",
      name: SITE_NAME,
    },
  },
  category: product.category,
}));

export default function MenuPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "The Royal Menu", href: "/menu" },
        ]}
      />

      {/* Product JSON-LD for each product */}
      {productJsonLdItems.map((item, index) => (
        <JsonLd key={index} data={item} />
      ))}

      {/* Hero heading */}
      <section className="relative bg-cream pt-20 pb-12 lg:pt-28 lg:pb-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-10 left-[15%] h-64 w-64 rounded-full bg-gold/5 blur-3xl" />
          <div className="absolute bottom-0 right-[10%] h-72 w-72 rounded-full bg-salsa-red/5 blur-3xl" />
        </div>
        <Container className="relative z-10">
          <SectionHeading
            eyebrow="Taste the Crown Jewels"
            heading="The Royal Menu"
            subtitle="Bold, handcrafted sweets born from Bangladeshi spice and Texan soul. Every creation tells a story of heritage, adventure, and love poured into each bite."
          />
        </Container>
      </section>

      {/* Menu Grid with Filters */}
      <section className="py-12 lg:py-20 bg-white">
        <Container>
          <MenuGrid products={products} />
        </Container>
      </section>

      <SectionDivider />

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-cream">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-brown">
              Ready to Order?
            </h2>
            <p className="mt-4 text-lg text-brown-light font-body leading-relaxed">
              Found something that speaks to your soul? Place your order for
              our next pop-up or request a custom creation for your special
              event.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button href="/order" size="lg">
                Place an Order
              </Button>
              <Button href="/catering" variant="secondary" size="lg">
                Catering Inquiry
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
