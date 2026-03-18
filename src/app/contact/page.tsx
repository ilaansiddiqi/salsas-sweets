import { createMetadata } from "@/lib/metadata";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/forms/ContactForm";
import {
  SITE_EMAIL,
  SITE_PHONE,
  SITE_LOCATION,
  SITE_INSTAGRAM,
} from "@/lib/constants";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Get in touch with Salsa's Sweets. Questions about orders, catering, or collaborations? We'd love to hear from you. Based in Austin, TX.",
  path: "/contact",
});

const hours = [
  { day: "Tuesday - Saturday", time: "8:00 AM - 4:00 PM" },
  { day: "Sunday", time: "Market Hours" },
  { day: "Monday", time: "Closed" },
];

const socials = [
  {
    label: "Instagram",
    href: `https://instagram.com/${SITE_INSTAGRAM}`,
    handle: `@${SITE_INSTAGRAM}`,
  },
  {
    label: "TikTok",
    href: `https://tiktok.com/@${SITE_INSTAGRAM}`,
    handle: `@${SITE_INSTAGRAM}`,
  },
  {
    label: "Facebook",
    href: `https://facebook.com/${SITE_INSTAGRAM}`,
    handle: "Salsa's Sweets",
  },
];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
      />

      {/* ── Hero ── */}
      <section className="bg-cream py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Get in Touch"
            heading="We&rsquo;d Love to Hear From You"
            subtitle="Whether you have a question about an order, want to discuss catering, or just want to say hi — drop us a line."
          />
        </Container>
      </section>

      {/* ── Two-column: Form + Info ── */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-5">
            {/* ── Contact Form (left / wider) ── */}
            <div className="lg:col-span-3">
              <h2 className="mb-6 font-heading text-2xl font-bold text-brown">
                Send Us a Message
              </h2>
              <ContactForm />
            </div>

            {/* ── Contact Info (right / narrower) ── */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-brown/10 bg-white p-8 shadow-md">
                <h2 className="font-heading text-2xl font-bold text-brown">
                  Contact Info
                </h2>

                <div className="mt-6 space-y-5">
                  {/* Email */}
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-0.5 text-lg text-salsa-red"
                      aria-hidden="true"
                    >
                      &#9993;
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-brown-light">
                        Email
                      </p>
                      <a
                        href={`mailto:${SITE_EMAIL}`}
                        className="text-sm font-medium text-brown underline-offset-2 hover:text-salsa-red hover:underline"
                      >
                        {SITE_EMAIL}
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-0.5 text-lg text-salsa-red"
                      aria-hidden="true"
                    >
                      &#9742;
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-brown-light">
                        Phone
                      </p>
                      <a
                        href={`tel:${SITE_PHONE.replace(/\D/g, "")}`}
                        className="text-sm font-medium text-brown underline-offset-2 hover:text-salsa-red hover:underline"
                      >
                        {SITE_PHONE}
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-0.5 text-lg text-salsa-red"
                      aria-hidden="true"
                    >
                      &#9906;
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-brown-light">
                        Location
                      </p>
                      <p className="text-sm font-medium text-brown">
                        {SITE_LOCATION}
                      </p>
                      <p className="text-xs text-brown-light">
                        Pop-up locations vary &mdash; check our events page
                      </p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-0.5 text-lg text-salsa-red"
                      aria-hidden="true"
                    >
                      &#9716;
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-brown-light">
                        Hours of Operation
                      </p>
                      <ul className="mt-1 space-y-0.5">
                        {hours.map((h) => (
                          <li
                            key={h.day}
                            className="flex justify-between gap-4 text-sm"
                          >
                            <span className="font-medium text-brown">
                              {h.day}
                            </span>
                            <span
                              className={
                                h.time === "Closed"
                                  ? "text-salsa-red"
                                  : "text-brown-light"
                              }
                            >
                              {h.time}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="mt-8 border-t border-brown/10 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brown-light">
                    Follow Us
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-brown/15 px-3 py-1.5 text-xs font-medium text-brown transition-colors duration-200 hover:border-salsa-red hover:text-salsa-red"
                      >
                        {social.label}
                        <span className="text-brown-light">
                          {social.handle}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── Map Placeholder ── */}
              <div className="mt-6 flex h-64 items-center justify-center rounded-2xl border-2 border-dashed border-brown/20 bg-cream-dark">
                <div className="text-center">
                  <span
                    className="text-4xl text-brown-light/50"
                    aria-hidden="true"
                  >
                    &#9906;
                  </span>
                  <p className="mt-2 text-sm font-medium text-brown-light">
                    Map &mdash; {SITE_LOCATION}
                  </p>
                  <p className="mt-1 text-xs text-brown-light/60">
                    Google Maps embed coming soon
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
