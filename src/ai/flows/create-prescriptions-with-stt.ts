'use server';
/**
 * @fileOverview Implements the CreatePrescriptionsWithSTT flow, allowing vets to create prescriptions using speech-to-text dictation.
 *
 * - createPrescriptionWithSTT - A function that handles the prescription creation process using STT.
 * - CreatePrescriptionWithSTTInput - The input type for the createPrescriptionWithSTT function.
 * - CreatePrescriptionWithSTTOutput - The return type for the createPrescriptionWithSTT function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const CreatePrescriptionWithSTTInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "The audio data URI containing the vet's dictation for the prescription, must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type CreatePrescriptionWithSTTInput = z.infer<typeof CreatePrescriptionWithSTTInputSchema>;

const CreatePrescriptionWithSTTOutputSchema = z.object({
  prescriptionText: z.string().describe('The transcribed text of the prescription.'),
});
export type CreatePrescriptionWithSTTOutput = z.infer<typeof CreatePrescriptionWithSTTOutputSchema>;

export async function createPrescriptionWithSTT(
  input: CreatePrescriptionWithSTTInput
): Promise<CreatePrescriptionWithSTTOutput> {
  return createPrescriptionWithSTTFlow(input);
}

const createPrescriptionWithSTTPrompt = ai.definePrompt({
  name: 'createPrescriptionWithSTTPrompt',
  input: {schema: CreatePrescriptionWithSTTInputSchema},
  output: {schema: CreatePrescriptionWithSTTOutputSchema},
  prompt: `You are a medical transcriptionist specializing in veterinary medicine. Please transcribe the following audio recording of a vet dictating a prescription.  Correct any errors in the transcription.

Audio: {{media url=audioDataUri}}`,
});

const createPrescriptionWithSTTFlow = ai.defineFlow(
  {
    name: 'createPrescriptionWithSTTFlow',
    inputSchema: CreatePrescriptionWithSTTInputSchema,
    outputSchema: CreatePrescriptionWithSTTOutputSchema,
  },
  async input => {
    const {output} = await createPrescriptionWithSTTPrompt(input);
    return output!;
  }
);

