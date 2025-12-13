'use server';

/**
 * @fileOverview Generates multiple creative product descriptions from a product name using AI.
 *
 * - generateCreativeDescriptions - A function that handles generating product descriptions.
 * - GenerateCreativeDescriptionsInput - The input type for the function.
 * - GenerateCreativeDescriptionsOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCreativeDescriptionsInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
});
export type GenerateCreativeDescriptionsInput = z.infer<typeof GenerateCreativeDescriptionsInputSchema>;

const GenerateCreativeDescriptionsOutputSchema = z.object({
  descriptions: z.array(z.string()).length(5).describe('An array of 5 creative product descriptions.'),
});
export type GenerateCreativeDescriptionsOutput = z.infer<typeof GenerateCreativeDescriptionsOutputSchema>;

export async function generateCreativeDescriptions(input: GenerateCreativeDescriptionsInput): Promise<GenerateCreativeDescriptionsOutput> {
  return generateCreativeDescriptionsFlow(input);
}

const descriptionPrompt = ai.definePrompt({
  name: 'descriptionPrompt',
  input: {schema: GenerateCreativeDescriptionsInputSchema},
  output: {schema: GenerateCreativeDescriptionsOutputSchema},
  prompt: `You are a world-class expert in e-commerce marketing and copywriting, tasked with creating powerful and realistic product descriptions.

Your goal is to generate 5 unique and compelling descriptions for the product: "{{{productName}}}".

To ensure the descriptions are top-quality, you must analyze the style, tone, and marketing language used on the following major e-commerce websites:
- https://gcc.luluhypermarket.com/en-qa/
- https://www.carrefourqatar.com/
- https://snoonu.com/

Each of the 5 descriptions must be substantial, with multiple sentences and rich content, aiming for at least 150 words. They should be persuasive, highlight key benefits, and use powerful, marketing-focused language to appeal to different customer segments.

Return the 5 descriptions in the required JSON format.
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
