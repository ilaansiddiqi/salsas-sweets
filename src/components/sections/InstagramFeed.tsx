import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { SITE_INSTAGRAM } from "@/lib/constants";

const overlayTints = [
  "bg-salsa-red/10",
  "bg-gold/15",
  "bg-teal/10",
  "bg-coral/10",
  "bg-sage/15",
  "bg-brown/10",
];

export default function InstagramFeed() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <Container>
        <SectionHeading
          eyebrow={`@${SITE_INSTAGRAM}`}
          heading="Follow the Flavor"
          subtitle="Behind-the-scenes baking, pop-up sneak peeks, and plenty of food photos. Come hang out with us."
        />

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {overlayTints.map((tint, i) => (
            <div
              key={i}
              className="group relative aspect-square overflow-hidden rounded-xl shadow-sm"
            >
              <Image
                src="/images/brand/salsa-sweets-sample.png"
                alt={`Salsa's Sweets Instagram post ${i + 1}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay tint to simulate visual variety */}
              <div
                className={`absolute inset-0 ${tint} transition-opacity duration-300 group-hover:opacity-0`}
              />
              {/* Hover overlay with Instagram icon */}
              <div className="absolute inset-0 flex items-center justify-center bg-salsa-red/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <svg
                  className="h-8 w-8 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button
            href={`https://instagram.com/${SITE_INSTAGRAM}`}
            variant="outline"
            size="lg"
          >
            Follow Us on Instagram
          </Button>
        </div>
      </Container>
    </section>
  );
}
