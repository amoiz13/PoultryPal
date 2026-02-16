"use server";

import { proactiveFlockAdvisory, ProactiveFlockAdvisoryInput } from "@/ai/flows/proactive-flock-advisory";
import { flockPerformanceSummary, FlockPerformanceSummaryInput } from "@/ai/flows/flock-performance-summary";

export async function getProactiveFlockAdvisory(input: ProactiveFlockAdvisoryInput) {
    try {
        const result = await proactiveFlockAdvisory(input);
        return result;
    } catch (error) {
        console.error('Error in getProactiveFlockAdvisory:', error);
        // Return a structured error response that the client can handle
        return {
            anomalyDetected: true,
            severity: 'high' as const,
            explanation: 'Failed to retrieve AI advisory due to a server error.',
            suggestions: ['Please check the server logs for more details.', 'Ensure the Genkit environment is configured correctly.'],
        };
    }
}

export async function getFlockPerformanceSummary(input: FlockPerformanceSummaryInput) {
     try {
        const result = await flockPerformanceSummary(input);
        return result;
    } catch (error) {
        console.error('Error in getFlockPerformanceSummary:', error);
        return {
            summary: 'Could not generate flock performance summary due to a server error. Please check the logs.'
        };
    }
}
