import { EventCard } from "@/components/event-card";
import { events } from "@/lib/events";

export default function Home() {
  return (
    <div className="space-y-8">
      <header className="text-center space-y-2">
        <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight text-primary">Discover Your Next Experience</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Browse our curated selection of local events, from intimate concerts to vibrant art exhibitions. Your next adventure awaits.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
