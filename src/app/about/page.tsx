import type { Metadata } from "next";
import Image from "next/image";
import { createMetadata } from "@/lib/metadata";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDivider from "@/components/ui/SectionDivider";
import Button from "@/components/ui/Button";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "Meet Salsabeel Maryam Khan — The Pastry Prime Minister. Born in Kuwait, raised in Bangladesh, baking bold fusion sweets in Austin, Texas.",
  path: "/about",
});

const journey = [
  {
    place: "Kuwait",
    period: "Where It Began",
    description:
      "Born into a world of warm spices and fragrant kitchens. The earliest memories are of cardamom-scented air and sweet, sticky treats shared with family.",
    icon: "🌙",
  },
  {
    place: "Bangladesh",
    period: "The Roots",
    description:
      "Raised in Dhaka, surrounded by the rich traditions of Bengali sweets — mishti doi, sandesh, and the intoxicating aroma of rosewater and saffron that filled every celebration.",
    icon: "🌺",
  },
  {
    place: "World Travels",
    period: "The Education",
    description:
      "A global nomad collecting flavors like postcards — tahini from the Middle East, pandan from Southeast Asia, mole from Mexico. Every country left a taste memory.",
    icon: "✈",
  },
  {
    place: "Texas",
    period: "Finding Home",
    description:
      "Austin became home — a city that celebrates bold flavors and creative spirits. The perfect place to fuse Bangladeshi heritage with Texan soul and start something sweet.",
    icon: "⭐",
  },
  {
    place: "Salsa's Sweets",
    period: "The Dream",
    description:
      "What started as baking for friends became a movement. Pop-ups, farmers markets, and a growing community of people who believe the best sweets tell a story.",
    icon: "👑",
  },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
      />

      {/* Hero Section */}
      <section className="relative bg-cream py-20 lg:py-28 overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-10 right-10 h-72 w-72 rounded-full bg-gold/5 blur-3xl" />
          <div className="absolute bottom-10 left-10 h-64 w-64 rounded-full bg-salsa-red/5 blur-3xl" />
        </div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Text */}
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <p className="font-accent text-gold uppercase tracking-[0.25em] text-sm mb-4">
                Meet the Baker
              </p>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-brown">
                The Pastry{" "}
                <span className="text-salsa-red">Prime Minister</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg sm:text-xl text-brown-light font-body leading-relaxed">
                Born in Kuwait, raised in Bangladesh, shaped by the world, and
                baking her heart out in Texas. This is the story of Salsabeel
                Maryam Khan and the sweets that carry her soul.
              </p>
            </div>

            {/* Founder image with decorative frame */}
            <div className="relative flex items-center justify-center">
              <div
                className="absolute h-[420px] w-[340px] rounded-3xl bg-gold/10 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative">
                <Image
                  src="/images/brand/salsa-cartoon.png"
                  alt="Salsabeel Maryam Khan — The Pastry Prime Minister, founder of Salsa's Sweets"
                  width={440}
                  height={620}
                  preload
                  className="relative z-10 drop-shadow-2xl rounded-2xl"
                />
                {/* Gold corner accents */}
                <div
                  className="absolute -top-4 -left-4 h-16 w-16 border-t-4 border-l-4 border-gold rounded-tl-xl"
                  aria-hidden="true"
                />
                <div
                  className="absolute -bottom-4 -right-4 h-16 w-16 border-b-4 border-r-4 border-gold rounded-br-xl"
                  aria-hidden="true"
                />
                <div
                  className="absolute -top-4 -right-4 h-10 w-10 border-t-4 border-r-4 border-salsa-red/30 rounded-tr-xl"
                  aria-hidden="true"
                />
                <div
                  className="absolute -bottom-4 -left-4 h-10 w-10 border-b-4 border-l-4 border-salsa-red/30 rounded-bl-xl"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <SectionDivider />

      {/* Full Biography Section */}
      <section className="py-20 lg:py-28 bg-white">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow="Our Story"
              heading="A Life Baked with Purpose"
            />

            <div className="mt-12 space-y-6 text-brown-light text-lg leading-relaxed font-body">
              <p>
                Salsabeel Maryam Khan was born in Kuwait and raised in
                Bangladesh, where the kitchen was always the heart of the
                home. Growing up in Dhaka, she was surrounded by the
                intoxicating aromas of her grandmother&rsquo;s cooking — the
                warmth of freshly ground cardamom, the floral sweetness of
                rosewater syrup pooling over golden mishti, and the bustling
                energy of neighborhood sweet shops where every treat told a
                story of celebration and community.
              </p>
              <p>
                But Salsa was never one to stay still. A natural-born
                explorer with an insatiable curiosity, she traveled the world
                with wide eyes and an open palate. From the saffron-laced
                pastries of Istanbul to the pandan-infused desserts of
                Southeast Asia, from the bold mole-spiced chocolates of
                Mexico City to the delicate patisserie of Paris — every
                destination left a flavor imprint on her soul. She
                didn&rsquo;t just taste; she studied, she absorbed, she
                remembered.
              </p>
              <p>
                When she finally settled in Austin, Texas, it wasn&rsquo;t by
                accident. Austin&rsquo;s spirit — bold, creative, fiercely
                independent — mirrored her own. Here was a city that
                celebrated the unconventional, where food trucks sat beside
                fine dining, where cultures collided in the most beautiful
                ways. It was the perfect place to plant roots and let her
                vision bloom.
              </p>
              <p>
                What started as baking for friends and family quickly grew
                into something bigger. People tasted her cardamom ginger
                cookies and wanted more. They tried her turmeric tahini
                creations and came back the next week. Word spread. Pop-ups
                began. A community formed — one united by the belief that the
                most extraordinary flavors are born when cultures meet,
                traditions evolve, and someone dares to bake with their whole
                heart.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <SectionDivider />

      {/* Mission & Values */}
      <section className="py-20 lg:py-28 bg-cream">
        <Container>
          <SectionHeading
            eyebrow="What We Believe"
            heading="Mission & Values"
            subtitle="Every bite from Salsa's Sweets carries a promise — bold flavor, honest craft, and a story worth telling."
          />

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                title: "Bold Flavors, No Apologies",
                description:
                  "We don't water down our spices or play it safe. Cardamom, saffron, ancho chile, turmeric — our ingredients are as fearless as the cultures they come from.",
                accent: "bg-salsa-red/10",
                iconColor: "text-salsa-red",
                icon: "🌶",
              },
              {
                title: "Handcrafted with Heart",
                description:
                  "Every single item is made by hand in small batches. No factories, no shortcuts. Just Salsa, her kitchen, and a whole lot of love poured into every recipe.",
                accent: "bg-gold/10",
                iconColor: "text-gold",
                icon: "💛",
              },
              {
                title: "Culture Is the Secret Ingredient",
                description:
                  "We believe the best food happens at the crossroads of cultures. Bangladeshi heritage meets Texan soul — and the result is something entirely new and unforgettable.",
                accent: "bg-teal/10",
                iconColor: "text-teal",
                icon: "✦",
              },
            ].map((value) => (
              <div
                key={value.title}
                className={`${value.accent} rounded-2xl p-8 text-center`}
              >
                <span
                  className={`text-4xl ${value.iconColor}`}
                  aria-hidden="true"
                >
                  {value.icon}
                </span>
                <h3 className="mt-4 font-heading text-xl font-bold text-brown">
                  {value.title}
                </h3>
                <p className="mt-3 text-brown-light font-body leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <SectionDivider />

      {/* Journey Timeline */}
      <section className="py-20 lg:py-28 bg-white">
        <Container>
          <SectionHeading
            eyebrow="The Journey"
            heading="From Kuwait to Austin"
            subtitle="A lifetime of flavors, distilled into every handcrafted sweet."
          />

          <div className="relative mt-14 mx-auto max-w-3xl">
            {/* Vertical line */}
            <div
              className="absolute left-6 top-0 bottom-0 w-px bg-gold/30 lg:left-1/2 lg:-translate-x-px"
              aria-hidden="true"
            />

            <div className="space-y-12">
              {journey.map((stop, index) => (
                <div
                  key={stop.place}
                  className={`relative flex flex-col lg:flex-row ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  } items-start gap-6 lg:gap-12`}
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute left-6 lg:left-1/2 -translate-x-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-cream border-4 border-gold text-lg z-10"
                    aria-hidden="true"
                  >
                    {stop.icon}
                  </div>

                  {/* Content card */}
                  <div
                    className={`ml-16 lg:ml-0 lg:w-[calc(50%-2rem)] ${
                      index % 2 === 0 ? "lg:pr-4" : "lg:pl-4"
                    }`}
                  >
                    <div className="rounded-2xl bg-cream p-6 shadow-sm">
                      <p className="font-accent text-gold uppercase tracking-[0.15em] text-xs mb-1">
                        {stop.period}
                      </p>
                      <h3 className="font-heading text-2xl font-bold text-brown">
                        {stop.place}
                      </h3>
                      <p className="mt-2 text-brown-light font-body leading-relaxed">
                        {stop.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <SectionDivider />

      {/* The Philosophy */}
      <section className="relative py-20 lg:py-28 bg-brown overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-10 left-[10%] text-gold/10 text-6xl font-heading select-none">
            ★
          </div>
          <div className="absolute bottom-10 right-[10%] text-gold/10 text-5xl font-heading select-none">
            ★
          </div>
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-gold/5 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-salsa-red/5 blur-3xl" />
        </div>

        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-accent text-gold uppercase tracking-[0.25em] text-sm mb-3">
              The Philosophy
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-cream leading-tight">
              Bold Flavors,{" "}
              <span className="text-gold">Cultural Fusion</span>
            </h2>
            <div className="mt-8 space-y-5 text-cream-dark text-lg font-body leading-relaxed">
              <p>
                At Salsa&rsquo;s Sweets, we believe that every dessert should
                be an experience — not just something sweet, but something
                that moves you. Our recipes are love letters to the places
                we&rsquo;ve been, the grandmothers who taught us, and the
                bold, unapologetic flavors that make food worth remembering.
              </p>
              <p>
                We don&rsquo;t follow trends. We follow our roots. Every
                pinch of saffron, every crack of cardamom, every drizzle of
                jaggery is intentional. We honor the traditions that shaped
                us while fearlessly creating something new — because the most
                exciting things happen at the intersection of cultures.
              </p>
              <p>
                This is food as storytelling. This is baking as
                art. This is Salsa&rsquo;s Sweets.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <SectionDivider />

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-cream">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-brown">
              Ready to Taste the Story?
            </h2>
            <p className="mt-4 text-lg text-brown-light font-body leading-relaxed">
              Explore our menu of bold, handcrafted sweets — each one a
              chapter in the Salsa&rsquo;s Sweets story.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button href="/menu" size="lg">
                Explore the Menu
              </Button>
              <Button href="/order" variant="secondary" size="lg">
                Order Now
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
