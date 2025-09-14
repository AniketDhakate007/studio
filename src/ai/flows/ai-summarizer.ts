'use server';

/**
 * @fileOverview AI-powered summarization of disaster education modules.
 *
 * - summarizeModule - A function that summarizes a given disaster education module.
 * - SummarizeModuleInput - The input type for the summarizeModule function.
 * - SummarizeModuleOutput - The return type for the summarizeModule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeModuleInputSchema = z.object({
  moduleContent: z
    .string()
    .describe('The content of the disaster education module to summarize.'),
});
export type SummarizeModuleInput = z.infer<typeof SummarizeModuleInputSchema>;

const SummarizeModuleOutputSchema = z.object({
  summary: z.string().describe('The summarized content of the module.'),
});
export type SummarizeModuleOutput = z.infer<typeof SummarizeModuleOutputSchema>;

export async function summarizeModule(input: SummarizeModuleInput): Promise<SummarizeModuleOutput> {
  return summarizeModuleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeModulePrompt',
  input: {schema: SummarizeModuleInputSchema},
  output: {schema: SummarizeModuleOutputSchema},
  prompt: `Summarize the following disaster education module content:

  {{{moduleContent}}}
  `,
});

const summarizeModuleFlow = ai.defineFlow(
  {
    name: 'summarizeModuleFlow',
    inputSchema: SummarizeModuleInputSchema,
    outputSchema: SummarizeModuleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
