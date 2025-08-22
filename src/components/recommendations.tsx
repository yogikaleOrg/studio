"use client";

import { useState, useEffect } from "react";
import type { Event } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getRecommendations } from "@/app/actions";
import { Wand2 } from "lucide-react";
import { Skeleton } from "./ui/skeleton";

interface RecommendationsProps {
  bookedEvents: Event[];
}

export function Recommendations({ bookedEvents }: RecommendationsProps) {
  const [recommendations, setRecommendations] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRecommendations = async () => {
    if (bookedEvents.length === 0) {
      setRecommendations("");
      return;
    }

    setIsLoading(true);
    setError(null);
    const bookingHistory = bookedEvents.map(e => e.name).join(', ');

    try {
      const result = await getRecommendations({ bookingHistory });
      setRecommendations(result.recommendations);
    } catch (err) {
      setError("Sorry, we couldn't fetch recommendations at this time.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Automatically fetch recommendations if there are booked events
    if(bookedEvents.length > 0) {
      fetchRecommendations();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(bookedEvents.map(e => e.id))]); // Depend on a stable representation of booked events

  if (bookedEvents.length === 0) {
    return (
       <Card className="text-center">
        <CardHeader>
            <CardTitle className="font-headline text-3xl">AI Recommendations</CardTitle>
            <CardDescription>Book an event to get personalized suggestions!</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1">
          <CardTitle className="font-headline text-3xl">You Might Also Like...</CardTitle>
          <CardDescription>AI-powered recommendations based on your booking history.</CardDescription>
        </div>
        <Button onClick={fetchRecommendations} disabled={isLoading} size="icon" variant="outline">
          <Wand2 className={`h-5 w-5 ${isLoading ? 'animate-pulse' : ''}`} />
          <span className="sr-only">Refresh Recommendations</span>
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ) : error ? (
          <p className="text-destructive">{error}</p>
        ) : (
          <p className="whitespace-pre-wrap text-muted-foreground">{recommendations || "No recommendations available yet."}</p>
        )}
      </CardContent>
    </Card>
  );
}
