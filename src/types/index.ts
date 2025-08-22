export type Event = {
  id: string;
  name: string;
  date: string;
  location: string;
  description: string;
  image: string;
  category: string;
};

export type Booking = {
  eventId: string;
  tickets: number;
  bookingDate: string;
  event?: Event;
};
