'use server';

/**
 * @fileOverview Generates multiple creative product descriptions from a product name using AI.
 *
 * - generateCreativeDescriptions - A function that handles generating product descriptions.
 * - GenerateCreativeDescriptionsInput - The input type for the function.
 * - GenerateCreativeDescriptionsOutput - The return type for the function.
 */

import {initializeGenkit} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCreativeDescriptionsInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  geminiApiKey: z.string().optional().describe('Optional Gemini API Key.'),
});
export type GenerateCreativeDescriptionsInput = z.infer<typeof GenerateCreativeDescriptionsInputSchema>;

const GenerateCreativeDescriptionsOutputSchema = z.object({
  descriptions: z.array(z.string()).length(5).describe('An array of 5 creative product descriptions.'),
});
export type GenerateCreativeDescriptionsOutput = z.infer<typeof GenerateCreativeDescriptionsOutputSchema>;

export async function generateCreativeDescriptions(input: GenerateCreativeDescriptionsInput): Promise<GenerateCreativeDescriptionsOutput> {
  const ai = initializeGenkit(input.geminiApiKey);

  const descriptionPrompt = ai.definePrompt({
    name: 'descriptionPrompt',
    input: {schema: GenerateCreativeDescriptionsInputSchema},
    output: {schema: GenerateCreativeDescriptionsOutputSchema},
    prompt: `You are a world-class expert in e-commerce marketing and copywriting, tasked with creating powerful, clear, human-written style, and attractive product descriptions.\
\
    Your goal is to generate 5 unique and compelling descriptions for the product: "{{{productName}}}". Each description should be presented with proper paragraph breaks for readability.\
\
    These descriptions are inspired by the style, tone, and marketing language used on the following major e-commerce websites (DO NOT mention these websites, their company names, or their specific products in the generated descriptions; use them only for stylistic reference):\
    - https://gcc.luluhypermarket.com/en-qa/\
    - https://www.carrefourqatar.com/\
    - https://snoonu.com/\
\
    Each of the 5 descriptions must be substantial, with 3-5 paragraphs and a total length of 150-250 words each. They should be persuasive, highlight key benefits, and use powerful, marketing-focused language to appeal to different customer segments. The content must be realistic and sound like it was written by a professional copywriter.\
    \
    Return the 5 descriptions in the required JSON format.\
    `,
  });

  const generateCreativeDescriptionsFlow = ai.defineFlow(
    {
      name: 'generateCreativeDescriptionsFlow',
      inputSchema: GenerateCreativeDescriptionsInputSchema,
      outputSchema: GenerateCreativeDescriptionsOutputSchema,
    },
    async input => {
      const {output} = await descriptionPrompt(input);

      if (!output) {
        throw new Error('Failed to generate product descriptions.');
      }

      return output;
    }
  );

  return generateCreativeDescriptionsFlow(input);
}
