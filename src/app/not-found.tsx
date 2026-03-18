import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-20 sm:py-32">
      <Container className="flex flex-col items-center text-center">
        {/* Salsa cartoon */}
        <div className="relative w-48 h-48 sm:w-64 sm:h-64 mb-8">
          <Image
            src="/images/brand/salsa-cartoon.png"
            alt="Salsa looking lost"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* 404 Number */}
        <p className="font-accent text-gold uppercase tracking-[0.3em] text-sm mb-3">
          Error 404
        </p>

        {/* Heading */}
        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brown leading-tight max-w-lg">
          Oops! This page got lost in the spice market
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-brown-light text-lg sm:text-xl font-body leading-relaxed max-w-md">
          We searched through every jar of cardamom and bag of saffron, but
          couldn&apos;t find what you&apos;re looking for.
        </p>

        {/* CTA */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button href="/" variant="primary" size="lg">
            Take Me Home
          </Button>
          <Button href="/menu" variant="outline" size="lg">
            Browse the Menu
          </Button>
        </div>
      </Container>
    </section>
  );
}
