import { createMetadata } from "@/lib/metadata";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDivider from "@/components/ui/SectionDivider";
import Button from "@/components/ui/Button";
import OrderForm from "@/components/forms/OrderForm";

export const metadata = createMetadata({
  title: "Order",
  description:
    "Order handcrafted cookies, cakes, and pastries from Salsa's Sweets. Pre-order for pickup, place a custom order, or inquire about catering in Austin, TX.",
  path: "/order",
});

const steps = [
  {
    number: 1,
    icon: "\uD83D\uDCCB",
    title: "Browse the Menu & Choose Your Treats",
    description:
      "Explore our full menu of handcrafted cookies, cakes, and seasonal pastries. Pick your favorites and decide on quantities.",
  },
  {
    number: 2,
    icon: "\uD83D\uDCDD",
    title: "Fill Out the Order Form",
    description:
      "Tell us what you'd like, when you need it, and any special requests. We'll confirm your order within 24 hours.",
  },
  {
    number: 3,
    icon: "\uD83C\uDF89",
    title: "Pick Up at Our Next Pop-Up",
    description:
      "Grab your order at our next pop-up event, or arrange delivery for larger orders. Fresh, warm, and ready for you.",
  },
];

const orderTypes = [
  {
    title: "Pre-Order Pickup",
    icon: "\uD83D\uDCE6",
    description:
      "Reserve your favorites ahead of time and skip the line at our next pop-up. Guaranteed availability for the items you love.",
    cta: "Place a Pre-Order",
  },
  {
    title: "Custom Order",
    icon: "\uD83C\uDF82",
    description:
      "Need something special? From custom-decorated cookies to celebration cakes with Bangladeshi-spiced flair, we'll craft it for you.",
    cta: "Start a Custom Order",
  },
  {
    title: "Catering Inquiry",
    icon: "\uD83C\uDF7D\uFE0F",
    description:
      "Planning an event? Let us bring the sweetness to your gathering with curated dessert spreads and catering packages.",
    cta: "Inquire About Catering",
  },
];

export default function OrderPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Order", href: "/order" },
        ]}
      />

      {/* ── Hero ── */}
      <section className="bg-cream py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Place Your Order"
            heading="Order Your Sweets"
            subtitle="From our kitchen to your hands — bold, handcrafted treats made with love, Bangladeshi spices, and a whole lot of butter."
          />
        </Container>
      </section>

      {/* ── How to Order ── */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            heading="How to Order"
            subtitle="Three simple steps to get your hands on something delicious."
          />

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative rounded-2xl bg-white p-8 text-center shadow-md transition-shadow duration-300 hover:shadow-lg"
              >
                {/* Step number badge */}
                <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-salsa-red text-sm font-bold text-white">
                  {step.number}
                </div>
                {/* Icon */}
                <div className="mb-3 text-4xl" aria-hidden="true">
                  {step.icon}
                </div>
                <h3 className="font-heading text-lg font-bold text-brown">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brown-light">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <SectionDivider />

      {/* ── Order Types ── */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            heading="Ways to Order"
            subtitle="Whether it's a quick pickup or a full catering spread, we've got you covered."
          />

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {orderTypes.map((type) => (
              <div
                key={type.title}
                className="flex flex-col rounded-2xl border border-brown/10 bg-white p-8 shadow-md transition-all duration-300 hover:border-gold/40 hover:shadow-lg"
              >
                <div className="mb-4 text-4xl" aria-hidden="true">
                  {type.icon}
                </div>
                <h3 className="font-heading text-xl font-bold text-brown">
                  {type.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-brown-light">
                  {type.description}
                </p>
                <div className="mt-6">
                  <Button href="#order-form" variant="outline" size="sm">
                    {type.cta}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <SectionDivider />

      {/* ── Order Form ── */}
      <section id="order-form" className="bg-cream py-16 sm:py-20">
        <Container className="max-w-2xl">
          <SectionHeading
            eyebrow="Ready to Order?"
            heading="Submit Your Order Request"
            subtitle="Fill out the form below and we'll get back to you within 24 hours to confirm the details."
          />

          <div className="mt-12">
            <OrderForm />
          </div>
        </Container>
      </section>

      <SectionDivider />

      {/* ── Lead Times ── */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <SectionHeading
            heading="Lead Times & Good to Know"
            subtitle="Please plan ahead so we can make everything fresh and perfect for you."
          />

          <div className="mt-10 rounded-2xl border border-gold/30 bg-white p-8 shadow-md">
            <ul className="space-y-4">
              {[
                {
                  label: "Cookies & Brownies",
                  time: "48 hours notice",
                },
                {
                  label: "Pastries & Seasonal Items",
                  time: "3 days notice",
                },
                {
                  label: "Custom Cakes",
                  time: "1 week notice",
                },
                {
                  label: "Wedding & Event Cakes",
                  time: "2-4 weeks notice",
                },
                {
                  label: "Catering Orders",
                  time: "1-2 weeks notice",
                },
              ].map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-3 text-sm"
                >
                  <span className="mt-0.5 text-gold" aria-hidden="true">
                    &#9830;
                  </span>
                  <div>
                    <span className="font-semibold text-brown">
                      {item.label}:
                    </span>{" "}
                    <span className="text-brown-light">{item.time}</span>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-xs leading-relaxed text-brown-light/70">
              Rush orders may be accommodated based on availability — reach out
              and we&rsquo;ll do our best! All orders require a 50% deposit for
              custom cakes and catering. Pickup is free at our pop-up locations;
              delivery available within Austin for orders over $75.
            </p>
          </div>

          <div className="mt-8 text-center">
            <Button href="/menu" variant="secondary">
              Browse Our Full Menu
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
