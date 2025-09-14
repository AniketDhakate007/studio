'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized learning paths based on a student's quiz scores and drill performance.
 *
 * - generatePersonalizedLearningPath - A function that generates a personalized learning path for a student.
 * - PersonalizedLearningPathInput - The input type for the generatePersonalizedLearningPath function.
 * - PersonalizedLearningPathOutput - The return type for the generatePersonalizedLearningPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLearningPathInputSchema = z.object({
  quizScores: z
    .record(z.number())
    .describe('A record of quiz scores, with module IDs as keys and scores as values.'),
  drillPerformance: z
    .record(z.string())
    .describe(
      'A record of drill performance, with drill types as keys and performance status (e.g., completed, incomplete) as values.'
    ),
  availableModules: z
    .array(z.string())
    .describe('An array of available module titles.'),
});

export type PersonalizedLearningPathInput = z.infer<
  typeof PersonalizedLearningPathInputSchema
>;

const PersonalizedLearningPathOutputSchema = z.object({
  recommendedModules: z
    .array(z.string())
    .describe(
      'An array of module titles recommended for the student, based on their quiz scores and drill performance.'
    ),
  rationale: z
    .string()
    .describe(
      'Explanation of why the modules were recommended, based on quiz scores and drill performance.'
    ),
});

export type PersonalizedLearningPathOutput = z.infer<
  typeof PersonalizedLearningPathOutputSchema
>;

export async function generatePersonalizedLearningPath(
  input: PersonalizedLearningPathInput
): Promise<PersonalizedLearningPathOutput> {
  return personalizedLearningPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLearningPathPrompt',
  input: {schema: PersonalizedLearningPathInputSchema},
  output: {schema: PersonalizedLearningPathOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized learning paths for students based on their quiz scores and drill performance in a disaster preparedness program.

  Analyze the student's quiz scores and drill performance to identify areas of weakness and recommend specific modules to improve their overall preparedness.

  Available Modules: {{availableModules}}

  Quiz Scores: {{quizScores}}

  Drill Performance: {{drillPerformance}}

  Based on this data, recommend a list of modules and explain why each module is recommended. Be brief and to the point. Use language appropriate for a student.
  `,
});

const personalizedLearningPathFlow = ai.defineFlow(
  {
    name: 'personalizedLearningPathFlow',
    inputSchema: PersonalizedLearningPathInputSchema,
    outputSchema: PersonalizedLearningPathOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
