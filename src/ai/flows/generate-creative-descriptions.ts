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
  prompt: `You are a world-class expert in e-commerce marketing and copywriting.
  
  Your task is to generate 5 unique and highly creative product descriptions for the product: "{{{productName}}}".
  
  To do this, imagine you have analyzed the product listings on major retail and e-commerce websites like Lulu Hypermarket, Nesto, Carrefour, Amazon, and Noon.
  
  Each description should be detailed, at least 100 words long, have a slightly different angle or tone to appeal to different customer segments. They should be compelling, persuasive, and highlight the key benefits of the product.
  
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
