// Scans vaccine stickers using AI OCR to extract and verify vaccine information.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const ScanVaccineStickerInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a vaccine sticker, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});

export type ScanVaccineStickerInput = z.infer<typeof ScanVaccineStickerInputSchema>;

const ScanVaccineStickerOutputSchema = z.object({
  vaccineName: z.string().describe('The name of the vaccine.'),
  brandName: z.string().describe('The brand name of the vaccine.'),
  batchNumber: z.string().describe('The batch number of the vaccine.'),
  expiryDate: z.string().describe('The expiry date of the vaccine.'),
});

export type ScanVaccineStickerOutput = z.infer<typeof ScanVaccineStickerOutputSchema>;

export async function scanVaccineSticker(
  input: ScanVaccineStickerInput
): Promise<ScanVaccineStickerOutput> {
  return scanVaccineStickerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scanVaccineStickerPrompt',
  input: {schema: ScanVaccineStickerInputSchema},
  output: {schema: ScanVaccineStickerOutputSchema},
  prompt: `You are an AI assistant specializing in extracting vaccine information from vaccine sticker photos. Extract the following information from the sticker:

- Vaccine Name
- Brand Name
- Batch Number
- Expiry Date

Here is the photo of the vaccine sticker: {{media url=photoDataUri}}

Ensure the information extracted is accurate and complete. If a field cannot be extracted, return "N/A".

Output the extracted information in JSON format.`,
});

const scanVaccineStickerFlow = ai.defineFlow(
  {
    name: 'scanVaccineStickerFlow',
    inputSchema: ScanVaccineStickerInputSchema,
    outputSchema: ScanVaccineStickerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
