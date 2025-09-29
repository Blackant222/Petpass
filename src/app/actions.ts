'use server';

import { interactWithAIChatbot } from '@/ai/flows/interact-with-ai-chatbot';
import { summarizeLabReport } from '@/ai/flows/summarize-lab-reports';
import { scanVaccineSticker } from '@/ai/flows/scan-vaccine-stickers';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const fileToDataURI = async (file: File): Promise<string> => {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  return `data:${file.type};base64,${buffer.toString('base64')}`;
};

export async function getChatbotResponse(
  petName: string,
  question: string,
  healthTimeline: string
) {
  try {
    const response = await interactWithAIChatbot({
      petName,
      question,
      healthTimeline,
    });
    return { success: true, answer: response.answer };
  } catch (error) {
    console.error(error);
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: errorMessage };
  }
}

const SummarizeReportSchema = z.object({
  file: z
    .instanceof(File)
    .refine((file) => file.size > 0, { message: 'File cannot be empty.' }),
});

export async function getLabReportSummary(prevState: any, formData: FormData) {
  const validatedFields = SummarizeReportSchema.safeParse({
    file: formData.get('file'),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      error: validatedFields.error.flatten().fieldErrors.file?.[0],
    };
  }

  try {
    const dataUri = await fileToDataURI(validatedFields.data.file);
    const response = await summarizeLabReport({ labReportDataUri: dataUri });
    // In a real app, you would save this to the DB
    revalidatePath('/reports');
    return { success: true, summary: response.summary };
  } catch (error) {
    console.error(error);
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: errorMessage };
  }
}

const ScanStickerSchema = z.object({
  file: z
    .instanceof(File)
    .refine((file) => file.size > 0, { message: 'File cannot be empty.' }),
});

export async function getVaccineInfoFromSticker(
  prevState: any,
  formData: FormData
) {
  const validatedFields = ScanStickerSchema.safeParse({
    file: formData.get('file'),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      error: validatedFields.error.flatten().fieldErrors.file?.[0],
    };
  }

  try {
    const dataUri = await fileToDataURI(validatedFields.data.file);
    const response = await scanVaccineSticker({ photoDataUri: dataUri });
    // In a real app, you would add this vaccination record to the pet's timeline
    return { success: true, data: response };
  } catch (error) {
    console.error(error);
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: errorMessage };
  }
}
