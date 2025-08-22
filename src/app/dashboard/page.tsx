"use client";

import { useBookings } from "@/hooks/use-bookings";
import { getEventById } from "@/lib/events";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import { Calendar, MapPin } from "lucide-react";
import { Recommendations } from "@/components/recommendations";

export default function DashboardPage() {
  const { bookings, isLoaded } = useBookings();

  const bookedEvents = bookings
    .map(booking => {
      const event = getEventById(booking.eventId);
      return event ? { ...booking, event } : null;
    })
    .filter(Boolean);

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-4xl font-headline font-bold text-primary">My Dashboard</h1>
        <p className="text-lg text-muted-foreground mt-1">
          Here are your booked events and personalized recommendations.
        </p>
      </header>

      <section>
        <h2 className="text-3xl font-headline font-semibold mb-6">My Tickets</h2>
        {!isLoaded ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        ) : bookedEvents.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">You haven't booked any events yet. Explore events to get started!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {bookedEvents.map(booking => booking && (
              <Card key={booking.event.id} className="overflow-hidden">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">{booking.event.name}</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="sm:col-span-1 flex items-center justify-center">
                    <Image
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=event-${booking.eventId}-tickets-${booking.tickets}`}
                      alt="Ticket QR Code"
                      width={150}
                      height={150}
                      className="rounded-md border-4 border-primary"
                    />
                  </div>
                  <div className="sm:col-span-2 space-y-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span>{new Date(booking.event.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span>{booking.event.location}</span>
                    </div>
                    <div className="font-bold text-lg text-primary">
                      {booking.tickets} Ticket{booking.tickets > 1 ? 's' : ''}
                    </div>
                     <p className="text-xs text-muted-foreground pt-2">
                      Booked on: {new Date(booking.bookingDate).toLocaleDateString()}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section>
        <Recommendations bookedEvents={bookedEvents.map(b => b!.event)} />
      </section>
    </div>
  );
}
