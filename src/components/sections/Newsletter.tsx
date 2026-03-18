import Container from "@/components/ui/Container";
import NewsletterForm from "@/components/forms/NewsletterForm";

export default function Newsletter() {
  return (
    <section className="relative bg-salsa-red py-20 lg:py-24 overflow-hidden">
      {/* Decorative gold elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-white/5 blur-3xl" />
        {/* Gold diamond accents */}
        <span className="absolute top-8 right-[12%] text-gold/20 text-2xl select-none">
          &#9830;
        </span>
        <span className="absolute bottom-10 left-[15%] text-gold/20 text-xl select-none">
          &#9830;
        </span>
      </div>

      <Container className="relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-accent uppercase tracking-[0.25em] text-sm text-gold mb-3">
            Stay in the Loop
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Join the Royal Court
          </h2>
          <p className="mt-4 text-lg text-white/80 font-body leading-relaxed">
            Get first access to pop-up dates, new flavors, and exclusive offers.
            No spam, just sweetness.
          </p>

          <div className="mt-10">
            <NewsletterForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
