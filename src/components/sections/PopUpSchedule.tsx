import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import EventCard from "@/components/cards/EventCard";
import { upcomingEvents } from "@/data/events";

export default function PopUpSchedule() {
  return (
    <section className="py-20 lg:py-28 bg-cream">
      <Container>
        <SectionHeading
          eyebrow="Upcoming Pop-Ups"
          heading="Find Us"
          subtitle="We bring the bakery to you. Catch us at these upcoming events across Austin."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {upcomingEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <Button href="/catering" variant="outline" size="lg">
            View All Events
          </Button>
        </div>
      </Container>
    </section>
  );
}
