// A Genkit Flow for generating quizzes based on disaster education module content.

'use server';

/**
 * @fileOverview Generates quizzes from disaster education modules using GenAI.
 *
 * - generateQuiz - A function that generates a quiz based on the content of a disaster education module.
 * - GenerateQuizInput - The input type for the generateQuiz function.
 * - GenerateQuizOutput - The return type for the generateQuiz function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuizInputSchema = z.object({
  moduleContent: z
    .string()
    .describe(
      'The content of the disaster education module to generate a quiz for.'
    ),
  numberOfQuestions: z
    .number()
    .min(1)
    .max(10)
    .default(5)
    .describe('The number of questions to generate for the quiz.'),
});
export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

const GenerateQuizOutputSchema = z.object({
  quizQuestions: z
    .array(z.string())
    .describe('The generated quiz questions.'),
  quizAnswers: z.array(z.string()).describe('The corresponding answers to the quiz questions.'),
});
export type GenerateQuizOutput = z.infer<typeof GenerateQuizOutputSchema>;

export async function generateQuiz(input: GenerateQuizInput): Promise<GenerateQuizOutput> {
  return generateQuizFlow(input);
}

const generateQuizPrompt = ai.definePrompt({
  name: 'generateQuizPrompt',
  input: {schema: GenerateQuizInputSchema},
  output: {schema: GenerateQuizOutputSchema},
  prompt: `You are an expert educator. Generate a quiz with {{numberOfQuestions}} questions and answers based on the following disaster education module content. The quiz should assess student understanding of the key concepts in the module. Format the response as two arrays: one for questions and one for answers.

Module Content: {{{moduleContent}}}`,
});

const generateQuizFlow = ai.defineFlow(
  {
    name: 'generateQuizFlow',
    inputSchema: GenerateQuizInputSchema,
    outputSchema: GenerateQuizOutputSchema,
  },
  async input => {
    const {output} = await generateQuizPrompt(input);
    return output!;
  }
);
