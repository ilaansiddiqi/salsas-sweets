import { createMetadata } from "@/lib/metadata";
import { faqItems } from "@/data/faq";
import { SITE_NAME } from "@/lib/constants";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import JsonLd from "@/components/seo/JsonLd";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import FAQAccordion from "./FAQAccordion";

export const metadata = createMetadata({
  title: "FAQ",
  description:
    "Frequently asked questions about Salsa's Sweets — ordering, delivery, catering, dietary options, and more.",
  path: "/faq",
});

export default function FAQPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  // Group FAQ items by category
  const categories = Array.from(new Set(faqItems.map((item) => item.category)));
  const groupedFaqs = categories.map((category) => ({
    category,
    items: faqItems.filter((item) => item.category === category),
  }));

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "FAQ", href: "/faq" },
        ]}
      />
      <JsonLd data={faqJsonLd} />

      <section className="py-16 sm:py-24">
        <Container className="max-w-3xl">
          <SectionHeading
            eyebrow="We've Got Answers"
            heading="Frequently Asked Questions"
            subtitle="Everything you need to know about ordering, catering, dietary options, and more. Can't find your answer? Reach out — we'd love to help."
          />

          <div className="mt-14 space-y-12">
            {groupedFaqs.map((group) => (
              <div key={group.category}>
                <h3 className="font-heading text-xl font-bold text-brown mb-4 pb-2 border-b border-cream-dark">
                  {group.category}
                </h3>
                <div className="divide-y divide-cream-dark">
                  {group.items.map((item) => (
                    <FAQAccordion
                      key={item.id}
                      question={item.question}
                      answer={item.answer}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
