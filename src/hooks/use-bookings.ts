"use client";

import { useState, useEffect, useCallback } from 'react';
import type { Booking } from '@/types';
import { useToast } from '@/hooks/use-toast';

const BOOKINGS_STORAGE_KEY = 'eventflow_bookings';

export function useBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedBookings = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (storedBookings) {
        setBookings(JSON.parse(storedBookings));
      }
    } catch (error) {
      console.error("Failed to load bookings from localStorage", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const saveBookings = useCallback((newBookings: Booking[]) => {
    try {
      setBookings(newBookings);
      window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(newBookings));
    } catch (error) {
      console.error("Failed to save bookings to localStorage", error);
      toast({
        variant: 'destructive',
        title: 'Booking Error',
        description: 'Could not save your booking. Please try again.',
      });
    }
  }, [toast]);

  const addBooking = useCallback((eventId: string, tickets: number) => {
    const newBooking: Booking = {
      eventId,
      tickets,
      bookingDate: new Date().toISOString(),
    };
    const updatedBookings = [...bookings, newBooking];
    saveBookings(updatedBookings);
    toast({
      title: 'Booking Confirmed!',
      description: `You have successfully booked ${tickets} ticket(s).`,
    });
  }, [bookings, saveBookings, toast]);

  const isEventBooked = useCallback((eventId: string) => {
    return bookings.some(booking => booking.eventId === eventId);
  }, [bookings]);

  return { bookings, addBooking, isEventBooked, isLoaded };
}
