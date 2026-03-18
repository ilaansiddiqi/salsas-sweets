import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import TestimonialCard from "@/components/cards/TestimonialCard";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const featured = testimonials.slice(0, 3);

  return (
    <section className="relative py-20 lg:py-28 bg-cream overflow-hidden">
      {/* Decorative gold star accents */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <span className="absolute top-12 left-[10%] text-gold/10 text-6xl font-heading select-none">
          ★
        </span>
        <span className="absolute top-24 right-[15%] text-gold/10 text-4xl font-heading select-none">
          ★
        </span>
        <span className="absolute bottom-16 left-[20%] text-gold/10 text-5xl font-heading select-none">
          ★
        </span>
        <span className="absolute bottom-28 right-[8%] text-gold/10 text-3xl font-heading select-none">
          ★
        </span>
      </div>

      <Container className="relative z-10">
        <SectionHeading
          eyebrow="What Our Customers Say"
          heading="Sweet Words"
          subtitle="Don&rsquo;t just take our word for it — hear from the people who keep coming back for more."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </Container>
    </section>
  );
}
