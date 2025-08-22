import type { Event } from '@/types';

export const events: Event[] = [
  {
    id: '1',
    name: 'Starlight Symphony Orchestra',
    date: '2024-08-15T20:00:00Z',
    location: 'Grand Concert Hall',
    description:
      'Experience a magical evening with the Starlight Symphony Orchestra, performing classical masterpieces under the stars. A night of enchanting music and breathtaking performances awaits.',
    image: 'https://placehold.co/600x400/4B0082/F5EEF8.png',
    category: 'Music',
  },
  {
    id: '2',
    name: 'Modern Art Metropolis',
    date: '2024-09-01T10:00:00Z',
    location: 'City Art Gallery',
    description:
      "Explore the vibrant world of contemporary art. This exhibition features innovative works from groundbreaking artists who are redefining the boundaries of creativity.",
    image: 'https://placehold.co/600x400/4B0082/F5EEF8.png',
    category: 'Art',
  },
  {
    id: '3',
    name: 'Indie Film Festival',
    date: '2024-09-10T18:00:00Z',
    location: 'The Majestic Theatre',
    description:
      'Discover the future of cinema at our annual Indie Film Festival. Showcasing a curated selection of compelling short films and features from emerging filmmakers.',
    image: 'https://placehold.co/600x400/4B0082/F5EEF8.png',
    category: 'Film',
  },
  {
    id: '4',
    name: 'Culinary Canvas: A Food & Art Fusion',
    date: '2024-08-22T19:00:00Z',
    location: 'The Gastronomy Hub',
    description:
      "A unique event where culinary arts meet visual arts. Taste exquisite dishes inspired by famous paintings, and watch live art creations. A feast for all your senses.",
    image: 'https://placehold.co/600x400/4B0082/F5EEF8.png',
    category: 'Food',
  },
  {
    id: '5',
    name: 'Rooftop Jazz Nights',
    date: '2024-08-25T21:00:00Z',
    location: 'The Skyline Lounge',
    description:
      "Unwind with smooth jazz and stunning city views. Our Rooftop Jazz Nights feature talented local musicians in an intimate, elegant setting. The perfect urban escape.",
    image: 'https://placehold.co/600x400/4B0082/F5EEF8.png',
    category: 'Music',
  },
  {
    id: '6',
    name: 'Tech Forward Summit 2024',
    date: '2024-10-05T09:00:00Z',
    location: 'Innovation Convention Center',
    description:
      'Join industry leaders and tech pioneers at the Tech Forward Summit. Explore the latest trends in AI, blockchain, and sustainable technology through keynotes and workshops.',
    image: 'https://placehold.co/600x400/4B0082/F5EEF8.png',
    category: 'Tech',
  },
];

export const getEventById = (id: string): Event | undefined => {
  return events.find((event) => event.id === id);
}
