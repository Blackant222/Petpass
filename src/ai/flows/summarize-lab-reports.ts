// SummarizeLabReports Story - As a user, I want to upload lab reports and receive an AI-generated summary in plain language so I can easily understand the results.

'use server';

/**
 * @fileOverview A flow that summarizes lab reports in plain language.
 *
 * - summarizeLabReport - A function that accepts a lab report (as a data URI) and returns a plain language summary.
 * - SummarizeLabReportInput - The input type for the summarizeLabReport function.
 * - SummarizeLabReportOutput - The return type for the summarizeLabReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeLabReportInputSchema = z.object({
  labReportDataUri: z
    .string()
    .describe(
      "A lab report document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type SummarizeLabReportInput = z.infer<typeof SummarizeLabReportInputSchema>;

const SummarizeLabReportOutputSchema = z.object({
  summary: z.string().describe('A plain language summary of the lab report.'),
});
export type SummarizeLabReportOutput = z.infer<typeof SummarizeLabReportOutputSchema>;

export async function summarizeLabReport(input: SummarizeLabReportInput): Promise<SummarizeLabReportOutput> {
  return summarizeLabReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeLabReportPrompt',
  input: {schema: SummarizeLabReportInputSchema},
  output: {schema: SummarizeLabReportOutputSchema},
  prompt: `You are an AI assistant specialized in summarizing lab reports for pet owners. Your goal is to provide a clear and concise summary of the lab report in plain language that is easy to understand, avoiding technical jargon.

  Please summarize the following lab report:
  {{media url=labReportDataUri}}
  `,
});

const summarizeLabReportFlow = ai.defineFlow(
  {
    name: 'summarizeLabReportFlow',
    inputSchema: SummarizeLabReportInputSchema,
    outputSchema: SummarizeLabReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
