import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export function initializeGenkit(apiKey?: string) {
  return genkit({
    plugins: [googleAI({ apiKey: apiKey || process.env.GEMINI_API_KEY || 'AIzaSyC8yEpzexicj1CIy2gQ9z5Bv2N7l2apKqU' })],
    model: 'googleai/gemini-2.5-flash',
  });
}
