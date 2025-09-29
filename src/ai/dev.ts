import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-lab-reports.ts';
import '@/ai/flows/interact-with-ai-chatbot.ts';
import '@/ai/flows/create-prescriptions-with-stt.ts';
import '@/ai/flows/scan-vaccine-stickers.ts';