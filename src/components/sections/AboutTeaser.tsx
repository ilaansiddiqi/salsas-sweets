import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function AboutTeaser() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image side */}
          <div className="relative flex justify-center">
            {/* Background decorative block */}
            <div
              className="absolute top-6 left-6 h-full w-full rounded-2xl bg-gold/10"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="/images/brand/salsa-cartoon.png"
                alt="Salsabeel Maryam Khan — founder of Salsa's Sweets"
                width={480}
                height={600}
                className="object-cover"
              />
            </div>
          </div>

          {/* Text side */}
          <div>
            <p className="font-accent text-gold uppercase tracking-[0.2em] text-sm mb-3">
              Meet the Baker
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brown leading-tight">
              The Pastry{" "}
              <span className="text-salsa-red">Prime Minister</span>
            </h2>

            <div className="mt-6 space-y-4 text-brown-light text-lg leading-relaxed font-body">
              <p>
                Born in Kuwait, raised in Bangladesh, and baking her heart out in
                Texas&mdash;Salsabeel Maryam Khan is on a mission to prove that
                the boldest flavors come from the crossroads of cultures.
              </p>
              <p>
                Every recipe starts with a memory: cardamom from her
                grandmother&rsquo;s kitchen, the smoky warmth of a Texas
                evening, the bustle of a Dhaka sweet shop. Salsa&rsquo;s Sweets
                is where all those worlds collide&mdash;one handcrafted bite at a
                time.
              </p>
            </div>

            <div className="mt-8">
              <Button href="/about" variant="outline" size="lg">
                Read Our Story
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
