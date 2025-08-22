"use server";

import { personalizedEventRecommendations } from "@/ai/flows/event-recommendations";
import type { PersonalizedEventRecommendationsInput } from "@/ai/flows/event-recommendations";

export async function getRecommendations(input: PersonalizedEventRecommendationsInput) {
    try {
        const result = await personalizedEventRecommendations(input);
        return result;
    } catch (error) {
        console.error("Error fetching recommendations:", error);
        throw new Error("Failed to get recommendations from AI");
    }
}
