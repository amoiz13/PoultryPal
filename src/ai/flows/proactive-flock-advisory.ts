'use server';
/**
 * @fileOverview An AI agent that proactively analyzes flock log data for anomalies.
 *
 * - proactiveFlockAdvisory - A function that analyzes flock data and provides advisories.
 * - ProactiveFlockAdvisoryInput - The input type for the proactiveFlockAdvisory function.
 * - ProactiveFlockAdvisoryOutput - The return type for the proactiveFlockAdvisory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProactiveFlockAdvisoryInputSchema = z.object({
  flockName: z.string().describe('The name of the flock.'),
  daysSinceStart: z
    .number()
    .describe('Number of days since the flock started.'),
  currentBirdCount: z.number().describe('The current number of birds in the flock.'),
  initialBirdCount: z.number().describe('The initial number of birds in the flock.'),
  dailyMortalityRateLast7Days: z
    .number()
    .describe('Average daily mortality rate percentage over the last 7 days (e.g., 0.5 for 0.5%).'),
  totalMortalityPercentage: z
    .number()
    .describe('Total mortality percentage since the flock started (e.g., 5 for 5%).'),
  averageFeedPerBirdLast7Days: z
    .number()
    .describe('Average feed consumed per bird per day over the last 7 days (in kg).'),
  averageWaterPerBirdLast7Days: z
    .number()
    .describe('Average water consumed per bird per day over the last 7 days (in liters).'),
  recentMortalityNotes: z
    .string()
    .optional()
    .describe('Concatenated notes from recent mortality logs, if any.'),
  recentFeedNotes: z
    .string()
    .optional()
    .describe('Concatenated notes from recent feed logs, if any.'),
  recentWaterNotes: z
    .string()
    .optional()
    .describe('Concatenated notes from recent water logs, if any.'),
  farmSettings: z
    .object({
      idealTemperature: z.number().optional(),
      idealHumidity: z.number().optional(),
      feedCost: z.number().optional(),
    })
    .optional()
    .describe('Farm-specific settings for context.'),
});
export type ProactiveFlockAdvisoryInput = z.infer<
  typeof ProactiveFlockAdvisoryInputSchema
>;

const ProactiveFlockAdvisoryOutputSchema = z.object({
  anomalyDetected: z
    .boolean()
    .describe('True if an unusual pattern or anomaly is detected, false otherwise.'),
  severity: z
    .enum(['low', 'medium', 'high', 'none'])
    .describe('The severity of the detected anomaly, or none if no anomaly.'),
  explanation: z
    .string()
    .describe('A natural language explanation of the potential issue detected.'),
  suggestions: z
    .array(z.string())
    .describe('A list of actionable suggestions for corrective action.'),
});
export type ProactiveFlockAdvisoryOutput = z.infer<
  typeof ProactiveFlockAdvisoryOutputSchema
>;

export async function proactiveFlockAdvisory(
  input: ProactiveFlockAdvisoryInput
): Promise<ProactiveFlockAdvisoryOutput> {
  return proactiveFlockAdvisoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'proactiveFlockAdvisoryPrompt',
  input: {schema: ProactiveFlockAdvisoryInputSchema},
  output: {schema: ProactiveFlockAdvisoryOutputSchema},
  prompt: `You are an expert poultry farm advisor. Your task is to analyze the provided flock data and identify any unusual patterns or anomalies in mortality, feed consumption, or water usage. Provide a clear explanation of any detected issues and offer actionable suggestions.

Flock Name: {{{flockName}}}
Days Since Start: {{{daysSinceStart}}} days
Initial Bird Count: {{{initialBirdCount}}}
Current Bird Count: {{{currentBirdCount}}}

Recent Metrics (Last 7 Days):
- Average Daily Mortality Rate: {{{dailyMortalityRateLast7Days}}}%
- Average Feed Per Bird Per Day: {{{averageFeedPerBirdLast7Days}}} kg
- Average Water Per Bird Per Day: {{{averageWaterPerBirdLast7Days}}} liters

Total Metrics:
- Total Mortality Percentage: {{{totalMortalityPercentage}}}%

Recent Log Notes:
{{#if recentMortalityNotes}}
Mortality Notes: {{{recentMortalityNotes}}}
{{/if}}
{{#if recentFeedNotes}}
Feed Notes: {{{recentFeedNotes}}}
{{/if}}
{{#if recentWaterNotes}}
Water Notes: {{{recentWaterNotes}}}
{{/if}}

Farm Settings:
{{#if farmSettings.idealTemperature}}
Ideal Temperature: {{{farmSettings.idealTemperature}}}°C
{{/if}}
{{#if farmSettings.idealHumidity}}
Ideal Humidity: {{{farmSettings.idealHumidity}}}%
{{/if}}
{{#if farmSettings.feedCost}}
Feed Cost: $1/{{{farmSettings.feedCost}}}kg
{{/if}}

Analyze the data to determine if there are any anomalies or unusual patterns. Consider the flock's age (daysSinceStart) and typical poultry behavior.

Rules for Anomaly Detection:
- **High Mortality**: A daily mortality rate above 0.5% or a sudden spike compared to previous days. Total mortality percentage exceeding 5% for young flocks or 10% for older flocks may indicate issues.
- **Low Feed/Water Intake**: Significantly lower average feed or water per bird than expected for the flock's age/type (e.g., typical broiler chickens consume around 100-150g feed/day and 200-300ml water/day at certain growth stages).
- **Inconsistent Notes**: Notes indicating health issues, changes in environment, or unusual behaviors that correlate with metric changes.
- **Sudden Changes**: Abrupt changes in any metric without clear explanation.

If no significant anomaly is detected, set 'anomalyDetected' to false, 'severity' to 'none', provide a positive message in 'explanation', and an empty 'suggestions' array. Otherwise, provide a concise explanation and specific, actionable suggestions.
`,
});

const proactiveFlockAdvisoryFlow = ai.defineFlow(
  {
    name: 'proactiveFlockAdvisoryFlow',
    inputSchema: ProactiveFlockAdvisoryInputSchema,
    outputSchema: ProactiveFlockAdvisoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
