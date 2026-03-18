import Container from "@/components/ui/Container";

const trustSignals = [
  { icon: "✦", label: "Handcrafted in Austin" },
  { icon: "🌶", label: "Real Spices, No Shortcuts" },
  { icon: "🎪", label: "Pop-Up Since 2024" },
  { icon: "💛", label: "500+ Happy Customers" },
];

export default function TrustBar() {
  return (
    <section className="bg-cream-dark border-y border-gold/20 py-6">
      <Container>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {trustSignals.map((signal) => (
            <li
              key={signal.label}
              className="flex items-center gap-2 text-sm font-semibold text-brown tracking-wide"
            >
              <span className="text-gold text-lg" aria-hidden="true">
                {signal.icon}
              </span>
              {signal.label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
