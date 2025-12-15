'use server';

/**
 * @fileOverview Generates product details from a product name using AI.
 *
 * - generateProductData - A function that handles generating product data.
 * - GenerateProductDataInput - The input type for the generateProductData function.
 * - GenerateProductDataOutput - The return type for the generateProductData function.
 */

import {initializeGenkit} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProductDataInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  geminiApiKey: z.string().optional().describe('Optional Gemini API Key.'),
});
export type GenerateProductDataInput = z.infer<typeof GenerateProductDataInputSchema>;

const GenerateProductDataOutputSchema = z.object({
  productDescription: z.string().describe('A concise and appealing summary of the product description, around 20-30 words.'),
  productPrice: z.string().describe('A realistic price for the product, formatted as a string (e.g., "$49.99").'),
  productAvailability: z.string().describe('The availability status of the product (e.g., "In Stock", "Out of Stock").'),
  productImage: z.string().describe('The URL of a placeholder product image from picsum.photos.'),
});
export type GenerateProductDataOutput = z.infer<typeof GenerateProductDataOutputSchema>;

export async function generateProductData(input: GenerateProductDataInput): Promise<GenerateProductDataOutput> {
  const ai = initializeGenkit(input.geminiApiKey);

  const productDataPrompt = ai.definePrompt({
    name: 'productDataPrompt',
    input: {schema: GenerateProductDataInputSchema},
    output: {schema: GenerateProductDataOutputSchema},
    prompt: `You are an AI assistant designed to generate realistic product information for an e-commerce store based on a product name.

    For the product named "{{{productName}}}", generate the following information:

    - productDescription: A concise and appealing summary of the product, around 20-30 words.
    - productPrice: A realistic price for the product, formatted as a string with a dollar sign (e.g., "$49.99").
    - productAvailability: The availability status, which should usually be "In Stock".
    - productImage: A placeholder image URL from "https://picsum.photos/seed/{a-random-word-from-product-name}/600/400".

    Return the generated information in JSON format.
    `,
  });

  const generateProductDataFlow = ai.defineFlow(
    {
      name: 'generateProductDataFlow',
      inputSchema: GenerateProductDataInputSchema,
      outputSchema: GenerateProductDataOutputSchema,
    },
    async input => {
      const {output} = await productDataPrompt(input);

      if (!output) {
        throw new Error('Failed to generate product data.');
      }

      return output;
    }
  );

  return generateProductDataFlow(input);
}
