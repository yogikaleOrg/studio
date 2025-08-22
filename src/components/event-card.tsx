import Link from 'next/link';
import Image from 'next/image';
import type { Event } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

interface EventCardProps {
  event: Event;
}

export const EventCard = ({ event }: EventCardProps) => {
  const eventDate = new Date(event.date);
  const formattedDate = eventDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Card className="flex flex-col overflow-hidden hover:shadow-2xl transition-shadow duration-300 group">
      <CardHeader className="p-0 relative">
        <Link href={`/events/${event.id}`} className="block">
          <Image
            src={event.image}
            alt={event.name}
            width={600}
            height={400}
            data-ai-hint={`${event.category.toLowerCase()} event`}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
      </CardHeader>
      <CardContent className="flex-grow p-6 space-y-3">
        <Badge variant="secondary" className="font-semibold">{event.category}</Badge>
        <CardTitle className="font-headline text-2xl leading-tight">
          <Link href={`/events/${event.id}`} className="hover:text-primary transition-colors">{event.name}</Link>
        </CardTitle>
        <div className="text-muted-foreground space-y-2">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{event.location}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button asChild className="w-full bg-primary hover:bg-accent transition-colors">
          <Link href={`/events/${event.id}`}>
            View Details
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};
