"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useBookings } from '@/hooks/use-bookings';
import { Ticket, Minus, Plus, CheckCircle } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

interface BookingSectionProps {
  eventId: string;
}

export function BookingSection({ eventId }: BookingSectionProps) {
  const [ticketCount, setTicketCount] = useState(1);
  const { addBooking, isEventBooked, isLoaded } = useBookings();
  const isBooked = isEventBooked(eventId);

  const handleBooking = () => {
    if (ticketCount > 0) {
      addBooking(eventId, ticketCount);
    }
  };
  
  if (!isLoaded) {
    return <Skeleton className="h-28 w-full" />;
  }

  if (isBooked) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-4 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-md">
        <CheckCircle className="w-12 h-12 mb-2" />
        <h3 className="font-headline text-xl font-semibold">Tickets Booked!</h3>
        <p>Check your dashboard to view your QR code.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="font-headline text-xl font-semibold text-primary flex items-center gap-2">
        <Ticket />
        Book Your Tickets
      </h3>
      <div className="space-y-2">
        <Label htmlFor="ticket-count">Number of Tickets</Label>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
            aria-label="Decrease ticket count"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <Input
            id="ticket-count"
            type="number"
            value={ticketCount}
            onChange={(e) => setTicketCount(Math.max(1, parseInt(e.target.value, 10) || 1))}
            min="1"
            className="text-center w-16"
          />
          <Button
            variant="outline"
            size="icon"
            onClick={() => setTicketCount(ticketCount + 1)}
            aria-label="Increase ticket count"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <Button onClick={handleBooking} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg py-6 transition-transform hover:scale-105">
        Book Now
      </Button>
    </div>
  );
}
