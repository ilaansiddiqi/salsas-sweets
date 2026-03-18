import { createMetadata } from "@/lib/metadata";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDivider from "@/components/ui/SectionDivider";
import Button from "@/components/ui/Button";
import EventCard from "@/components/cards/EventCard";
import { cateringPackages, upcomingEvents } from "@/data/events";

export const metadata = createMetadata({
  title: "Catering & Events",
  description:
    "Make your next event unforgettable with Salsa's Sweets catering. Cookie boxes, dessert tables, and bespoke wedding packages in Austin, TX.",
  path: "/catering",
});

const services = [
  {
    icon: "\uD83C\uDF6A",
    title: "Corporate Events & Gifts",
    description:
      "Impress clients and celebrate your team with beautifully packaged cookie boxes, branded treats, and curated dessert spreads for any corporate occasion.",
  },
  {
    icon: "\uD83C\uDF82",
    title: "Birthdays & Celebrations",
    description:
      "Custom cakes, themed cookie sets, and dessert tables that match your party's vibe. We'll help you make every birthday, baby shower, or milestone extra sweet.",
  },
  {
    icon: "\uD83D\uDC8D",
    title: "Weddings & Engagements",
    description:
      "From tastings to your big day, we create bespoke wedding cakes, dessert bars, and late-night cookie boxes that reflect your story and your flavors.",
  },
  {
    icon: "\uD83C\uDF1F",
    title: "Pop-Up Collaborations",
    description:
      "We partner with local businesses, markets, and festivals to bring Salsa's Sweets to your venue. Let's create something special together.",
  },
];

export default function CateringPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Catering", href: "/catering" },
        ]}
      />

      {/* ── Hero ── */}
      <section className="bg-cream py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Catering & Events"
            heading="Let Us Make Your Event Sweeter"
            subtitle="From intimate gatherings to grand celebrations, we bring bold flavors, beautiful presentation, and a whole lot of heart to every occasion."
          />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href="#packages" size="lg">
              View Packages
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Get a Custom Quote
            </Button>
          </div>
        </Container>
      </section>

      {/* ── What We Offer ── */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            heading="What We Offer"
            subtitle="No matter the occasion, we've got the perfect sweet solution for you."
          />

          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.title}
                className="flex gap-5 rounded-2xl bg-white p-6 shadow-md transition-shadow duration-300 hover:shadow-lg"
              >
                <div
                  className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-cream-dark text-3xl"
                  aria-hidden="true"
                >
                  {service.icon}
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-brown">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-brown-light">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <SectionDivider />

      {/* ── Catering Packages ── */}
      <section id="packages" className="bg-cream py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Our Packages"
            heading="Catering Packages"
            subtitle="Choose a package that fits your event, or contact us for a fully custom experience."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {cateringPackages.map((pkg, index) => (
              <div
                key={pkg.id}
                className={`relative flex flex-col rounded-2xl bg-white p-8 shadow-md transition-all duration-300 hover:shadow-lg ${
                  index === 1
                    ? "border-2 border-gold lg:-translate-y-2"
                    : "border border-brown/10"
                }`}
              >
                {/* Popular badge for middle package */}
                {index === 1 && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                    Most Popular
                  </span>
                )}

                <h3 className="font-heading text-xl font-bold text-brown">
                  {pkg.name}
                </h3>

                {/* Price */}
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-heading text-3xl font-bold text-salsa-red">
                    ${pkg.pricePerPerson}
                  </span>
                  <span className="text-sm text-brown-light">/ person</span>
                </div>

                {/* Guest range */}
                <p className="mt-1 text-xs text-brown-light">
                  {pkg.minGuests}&ndash;{pkg.maxGuests} guests
                </p>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-brown-light">
                  {pkg.description}
                </p>

                {/* Inclusions */}
                <ul className="mt-6 space-y-2 border-t border-brown/10 pt-6">
                  {pkg.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-brown"
                    >
                      <span
                        className="mt-0.5 text-gold"
                        aria-hidden="true"
                      >
                        &#10003;
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Button
                    href="/contact"
                    variant={index === 1 ? "primary" : "outline"}
                    className="w-full"
                  >
                    Get Started
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <SectionDivider />

      {/* ── Upcoming Pop-Ups ── */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Come See Us"
            heading="Upcoming Pop-Ups"
            subtitle="Catch us at these upcoming events around Austin. Pre-orders are always welcome!"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </Container>
      </section>

      <SectionDivider />

      {/* ── Custom Catering CTA ── */}
      <section className="bg-cream py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <SectionHeading
            heading="Need Something Custom?"
            subtitle="Every event is unique — and so is every dessert table we create. Tell us about your vision and we'll put together a bespoke proposal just for you."
          />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" size="lg">
              Contact Us for a Custom Quote
            </Button>
            <Button href="/order" variant="outline" size="lg">
              Place an Order
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
