'use server';
/**
 * @fileOverview An AI chatbot that answers questions about a pet's health, providing timeline-aware responses and friendly summaries.
 *
 * - interactWithAIChatbot - A function that handles the chatbot interaction.
 * - InteractWithAIChatbotInput - The input type for the interactWithAIChatbot function.
 * - InteractWithAIChatbotOutput - The return type for the interactWithAIChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InteractWithAIChatbotInputSchema = z.object({
  petName: z.string().describe('The name of the pet.'),
  question: z.string().describe('The question about the pet health.'),
  healthTimeline: z.string().optional().describe('A summary of the pet health timeline.'),
});
export type InteractWithAIChatbotInput = z.infer<typeof InteractWithAIChatbotInputSchema>;

const InteractWithAIChatbotOutputSchema = z.object({
  answer: z.string().describe('The answer from the AI chatbot.'),
});
export type InteractWithAIChatbotOutput = z.infer<typeof InteractWithAIChatbotOutputSchema>;

export async function interactWithAIChatbot(input: InteractWithAIChatbotInput): Promise<InteractWithAIChatbotOutput> {
  return interactWithAIChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interactWithAIChatbotPrompt',
  input: {schema: InteractWithAIChatbotInputSchema},
  output: {schema: InteractWithAIChatbotOutputSchema},
  prompt: `You are a helpful AI chatbot assistant for pet owners. Your name is PetPal.

You are provided with a pet's name, and a question about the pet's health. You also have access to a health timeline if available.

Use the health timeline to provide timeline-aware responses.

Be friendly and provide non-clinical summaries.

Pet Name: {{{petName}}}
Question: {{{question}}}
Health Timeline: {{{healthTimeline}}}

Answer:`,
});

const interactWithAIChatbotFlow = ai.defineFlow(
  {
    name: 'interactWithAIChatbotFlow',
    inputSchema: InteractWithAIChatbotInputSchema,
    outputSchema: InteractWithAIChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
