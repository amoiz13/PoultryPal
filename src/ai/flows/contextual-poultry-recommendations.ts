'use server';
/**
 * @fileOverview This file implements a Genkit flow for providing contextual poultry recommendations.
 *
 * - contextualPoultryRecommendations - A function that provides actionable recommendations based on flock data and detected anomalies.
 * - ContextualPoultryRecommendationInput - The input type for the recommendations function.
 * - ContextualPoultryRecommendationOutput - The return type for the recommendations function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ContextualPoultryRecommendationInputSchema = z.object({
  flockName: z.string().describe('The name of the flock.'),
  flockStartDate: z.string().describe('The start date of the flock in YYYY-MM-DD format.'),
  currentBirdCount: z.number().describe('The current number of birds in the flock.'),
  initialBirdCount: z.number().describe('The initial number of birds in the flock.'),
  totalMortalityCount: z.number().describe('The total number of birds that have died since the flock started.'),
  dailyMortalityCount: z.number().describe('The number of birds that died in the last 24 hours.'),
  totalFeedUsedKg: z.number().describe('The total amount of feed consumed by the flock in kilograms.'),
  totalWaterUsedLiters: z.number().describe('The total amount of water consumed by the flock in liters.'),
  farmName: z.string().describe('The name of the farm.'),
  anomalyDescription: z.string().describe(
    'A description of the detected anomaly or specific log entry that triggered this request. ' +
    'Examples: "High daily mortality of 50 birds", "Feed intake significantly dropped by 15%", ' +
    '"Water consumption is 20% lower than average".'
  ),
  currentDate: z.string().describe('The current date in YYYY-MM-DD format, used for timely advice.'),
});
export type ContextualPoultryRecommendationInput = z.infer<typeof ContextualPoultryRecommendationInputSchema>;

const ContextualPoultryRecommendationOutputSchema = z.object({
  recommendationTitle: z.string().describe('A concise title for the recommendation.'),
  recommendationSummary: z.string().describe('A brief summary explaining the context and the main advice.'),
  potentialCauses: z.array(z.string()).describe('A list of potential causes for the described anomaly.'),
  actionableSteps: z.array(z.string()).describe('A list of concrete, actionable steps the farm owner can take.'),
  severity: z.enum(['low', 'medium', 'high', 'critical']).describe('The severity of the situation.'),
});
export type ContextualPoultryRecommendationOutput = z.infer<typeof ContextualPoultryRecommendationOutputSchema>;

const poultryRecommendationPrompt = ai.definePrompt({
  name: 'poultryRecommendationPrompt',
  input: { schema: ContextualPoultryRecommendationInputSchema },
  output: { schema: ContextualPoultryRecommendationOutputSchema },
  prompt: `You are an expert poultry farming advisor for the farm named '{{{farmName}}}'.
Your role is to provide contextual, actionable recommendations based on the provided flock data and any detected anomalies or specific log entries.

Today's Date: {{{currentDate}}}

Flock Details:
  Name: {{{flockName}}}
  Start Date: {{{flockStartDate}}}
  Current Birds: {{{currentBirdCount}}}
  Initial Birds: {{{initialBirdCount}}}
  Total Mortality: {{{totalMortalityCount}}} (Daily: {{{dailyMortalityCount}}})
  Total Feed Used: {{{totalFeedUsedKg}}} kg
  Total Water Used: {{{totalWaterUsedLiters}}} liters

Anomaly/Triggering Event: {{{anomalyDescription}}}

Based on this information, provide a recommendation to the farm owner. Focus on potential causes and concrete, actionable steps they can take. Also, assess the severity of the situation.

Your response MUST be in JSON format matching the specified output schema.`,
});

export async function contextualPoultryRecommendations(input: ContextualPoultryRecommendationInput): Promise<ContextualPoultryRecommendationOutput> {
  return contextualPoultryRecommendationsFlow(input);
}

const contextualPoultryRecommendationsFlow = ai.defineFlow(
  {
    name: 'contextualPoultryRecommendationsFlow',
    inputSchema: ContextualPoultryRecommendationInputSchema,
    outputSchema: ContextualPoultryRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await poultryRecommendationPrompt(input);
    if (!output) {
      throw new Error('Failed to get recommendation from AI model.');
    }
    return output;
  }
);
