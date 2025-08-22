import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getEventById } from '@/lib/events';
import { Calendar, MapPin, Ticket } from 'lucide-react';
import { BookingSection } from '@/components/booking-section';
import { Badge } from '@/components/ui/badge';

type EventPageProps = {
  params: {
    id: string;
  };
};

export default function EventPage({ params }: EventPageProps) {
  const event = getEventById(params.id);

  if (!event) {
    notFound();
  }
  
  const eventDate = new Date(event.date);
  const formattedDate = eventDate.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedTime = eventDate.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-card rounded-lg shadow-xl overflow-hidden">
        <div className="relative h-64 md:h-96 w-full">
          <Image
            src={event.image}
            alt={event.name}
            layout="fill"
            objectFit="cover"
            data-ai-hint={`${event.category.toLowerCase()} event`}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 md:p-8">
            <Badge variant="secondary" className="mb-2 text-lg">{event.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-white shadow-text">
              {event.name}
            </h1>
          </div>
        </div>

        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <h2 className="font-headline text-2xl font-semibold text-primary">About this event</h2>
            <p className="text-lg leading-relaxed">{event.description}</p>
          </div>
          <div className="space-y-6">
             <div className="space-y-4 p-4 bg-secondary/50 rounded-lg">
                <div className="flex items-start gap-4">
                  <Calendar className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold font-headline">Date and Time</h3>
                    <p className="text-muted-foreground">{formattedDate}</p>
                    <p className="text-muted-foreground">{formattedTime}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold font-headline">Location</h3>
                    <p className="text-muted-foreground">{event.location}</p>
                  </div>
                </div>
             </div>
             <div className="p-4 bg-secondary/50 rounded-lg">
               <BookingSection eventId={event.id} />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
