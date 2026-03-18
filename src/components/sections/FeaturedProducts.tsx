import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ProductCard from "@/components/cards/ProductCard";
import { products } from "@/data/products";

export default function FeaturedProducts() {
  const featured = products.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="py-20 lg:py-28 bg-cream">
      <Container>
        <SectionHeading
          eyebrow="Taste the Crown Jewels"
          heading="The Royal Menu"
          subtitle="Bold flavors rooted in heritage, baked with love in Texas. Each creation tells a story of spice, soul, and celebration."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <Button href="/menu" variant="outline" size="lg">
            View Full Menu
          </Button>
        </div>
      </Container>
    </section>
  );
}
