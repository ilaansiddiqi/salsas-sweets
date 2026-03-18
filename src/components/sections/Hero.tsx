import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-cream overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-20 left-10 h-64 w-64 rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute bottom-20 right-10 h-80 w-80 rounded-full bg-salsa-red/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-coral/5 blur-3xl" />
      </div>

      <Container className="relative z-10 flex min-h-screen items-center py-20">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — Copy */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <p className="font-accent text-gold uppercase tracking-[0.25em] text-sm mb-4">
              The Pastry Prime Minister
            </p>

            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] text-brown">
              Where Spice{" "}
              <span className="text-salsa-red">Meets</span>{" "}
              Soul
            </h1>

            <p className="mt-6 max-w-lg text-lg sm:text-xl text-brown-light font-body leading-relaxed">
              Bold, handcrafted sweets born from Bangladeshi spice and Texan
              soul. Every bite is a journey&mdash;cardamom to cayenne, Dhaka to
              Austin.
            </p>

            {/* CTA buttons */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href="/menu" size="lg">
                Explore the Menu
              </Button>
              <Button href="/order" variant="secondary" size="lg">
                Order Now
              </Button>
            </div>

            {/* Social proof micro-stat */}
            <div className="mt-10 flex items-center gap-3 text-sm text-brown-light">
              <span className="flex text-gold text-lg" aria-hidden="true">
                ★★★★★
              </span>
              <span>Loved by 500+ customers in Austin</span>
            </div>
          </div>

          {/* Right — Tarot card illustration */}
          <div className="relative flex items-center justify-center">
            {/* Glow behind image */}
            <div
              className="absolute h-[420px] w-[320px] rounded-3xl bg-gold/10 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative">
              <Image
                src="/images/brand/salsa-cartoon.png"
                alt="Salsa's Sweets — The Pastry Prime Minister tarot card illustration"
                width={440}
                height={620}
                preload
                className="relative z-10 drop-shadow-2xl rounded-2xl"
              />
              {/* Decorative gold corner accents */}
              <div
                className="absolute -top-4 -left-4 h-12 w-12 border-t-4 border-l-4 border-gold rounded-tl-xl"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-4 -right-4 h-12 w-12 border-b-4 border-r-4 border-gold rounded-br-xl"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
