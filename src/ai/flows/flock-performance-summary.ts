'use server';
/**
 * @fileOverview A Genkit flow for generating a natural language summary of a poultry flock's performance and activities.
 *
 * - flockPerformanceSummary - A function that generates the summary.
 * - FlockPerformanceSummaryInput - The input type for the flockPerformanceSummary function.
 * - FlockPerformanceSummaryOutput - The return type for the flockPerformanceSummary function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FlockPerformanceSummaryInputSchema = z.object({
  flockName: z.string().describe('The name of the flock.'),
  startDate: z.string().describe('The start date of the flock (YYYY-MM-DD).'),
  initialBirdCount: z.number().describe('The initial number of birds in the flock.'),
  currentBirdCount: z.number().describe('The current number of birds in the flock.'),
  summaryPeriodStartDate: z.string().describe('The start date of the summary period (YYYY-MM-DD).'),
  summaryPeriodEndDate: z.string().describe('The end date of the summary period (YYYY-MM-DD).'),
  mortalityCountInPeriod: z.number().describe('The number of mortalities recorded during the summary period.'),
  totalFeedConsumptionInPeriod: z.number().describe('The total feed consumed (in kg) during the summary period.'),
  totalWaterConsumptionInPeriod: z.number().describe('The total water consumed (in liters) during the summary period.'),
  equipmentIssuesInPeriod: z.array(z.string()).describe('A list of descriptions of equipment issues recorded during the summary period.'),
  totalMortalityOverall: z.number().describe('The total number of mortalities since the flock started.'),
  totalFeedOverall: z.number().describe('The total feed consumed (in kg) since the flock started.'),
  totalWaterOverall: z.number().describe('The total water consumed (in liters) since the flock started.'),
  daysSinceFlockStart: z.number().describe('The number of days since the flock started.'),
});
export type FlockPerformanceSummaryInput = z.infer<typeof FlockPerformanceSummaryInputSchema>;

const FlockPerformanceSummaryOutputSchema = z.object({
  summary: z.string().describe('A natural language summary of the flock\'s performance and activities.'),
});
export type FlockPerformanceSummaryOutput = z.infer<typeof FlockPerformanceSummaryOutputSchema>;

const prompt = ai.definePrompt({
  name: 'flockPerformanceSummaryPrompt',
  input: { schema: FlockPerformanceSummaryInputSchema },
  output: { schema: FlockPerformanceSummaryOutputSchema },
  prompt: `You are an experienced and concise poultry farm manager. Your task is to provide a natural language summary of the active flock's performance and key activities for the period from {{summaryPeriodStartDate}} to {{summaryPeriodEndDate}}.\n\nHere are the details for the flock and its activities:\n\nFlock Name: {{flockName}}\nFlock Start Date: {{startDate}} ({{daysSinceFlockStart}} days old)\nInitial Bird Count: {{initialBirdCount}}\nCurrent Bird Count: {{currentBirdCount}}\n\nSummary Period: {{summaryPeriodStartDate}} to {{summaryPeriodEndDate}}\n- Mortalities in this period: {{mortalityCountInPeriod}} birds\n- Feed Consumption in this period: {{totalFeedConsumptionInPeriod}} kg\n- Water Consumption in this period: {{totalWaterConsumptionInPeriod}} liters\n{{#if equipmentIssuesInPeriod}}\n- Equipment Issues reported in this period:\n  {{#each equipmentIssuesInPeriod}}\n  - {{{this}}}\n  {{/each}}\n{{else}}\n- No significant equipment issues reported in this period.\n{{/if}}\n\nOverall Totals (since flock start):\n- Total Mortalities: {{totalMortalityOverall}} birds\n- Total Feed Consumed: {{totalFeedOverall}} kg\n- Total Water Consumed: {{totalWaterOverall}} liters\n\nBased on this information, provide a concise daily or weekly summary of the flock's status and performance. Highlight any significant changes, trends, or notable events from the summary period. The summary should be easy to read and understand for a farm owner who needs a quick update.\n`,
});

const flockPerformanceSummaryFlow = ai.defineFlow(
  {
    name: 'flockPerformanceSummaryFlow',
    inputSchema: FlockPerformanceSummaryInputSchema,
    outputSchema: FlockPerformanceSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

export async function flockPerformanceSummary(input: FlockPerformanceSummaryInput): Promise<FlockPerformanceSummaryOutput> {
  return flockPerformanceSummaryFlow(input);
}
