'use server';

/**
 * @fileOverview Fetches product information from a URL and summarizes key details using AI.
 *
 * - fetchAndSummarizeProductData - A function that handles fetching and summarizing product data.
 * - FetchAndSummarizeProductDataInput - The input type for the fetchAndSummarizeProductData function.
 * - FetchAndSummarizeProductDataOutput - The return type for the fetchAndSummarizeProductData function.
 */

import {initializeGenkit} from '@/ai/genkit';
import {z} from 'genkit';
import { fetchProductDetails } from '../../services/product-data-fetcher';

const FetchAndSummarizeProductDataInputSchema = z.object({
  productUrl: z.string().url().describe('The URL of the product page.'),
  geminiApiKey: z.string().optional().describe('Optional Gemini API Key.'),
});
export type FetchAndSummarizeProductDataInput = z.infer<typeof FetchAndSummarizeProductDataInputSchema>;

const FetchAndSummarizeProductDataOutputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  productDescription: z.string().describe('A concise summary of the product description.'),
  productPrice: z.string().describe('The price of the product.'),
  productAvailability: z.string().describe('The availability status of the product.'),
  productImage: z.string().describe('The URL of the product image.'),
});
export type FetchAndSummarizeProductDataOutput = z.infer<typeof FetchAndSummarizeProductDataOutputSchema>;

export async function fetchAndSummarizeProductData(input: FetchAndSummarizeProductDataInput): Promise<FetchAndSummarizeProductDataOutput> {
  return fetchAndSummarizeProductDataFlow(input);
}

const productSummaryPrompt = ai.definePrompt({
  name: 'productSummaryPrompt',
  input: {schema: FetchAndSummarizeProductDataInputSchema},
  output: {schema: FetchAndSummarizeProductDataOutputSchema},
  prompt: `You are an AI assistant designed to extract and summarize product information from a given product page. 

  Based on the content of the following URL: {{{productUrl}}}, extract the following information:

  - productName: The name of the product.
  - productDescription: A concise summary of the product description.
  - productPrice: The price of the product.
  - productAvailability: The availability status of the product.
  - productImage: URL of the product image.

  Return the extracted information in JSON format.
  `,
});

const fetchAndSummarizeProductDataFlow = ai.defineFlow(
  {
    name: 'fetchAndSummarizeProductDataFlow',
    inputSchema: FetchAndSummarizeProductDataInputSchema,
    outputSchema: FetchAndSummarizeProductDataOutputSchema,
  },
  async input => {
    const productDetails = await fetchProductDetails(input.productUrl);

    const promptInput = {
      productUrl: input.productUrl,
    };

    const {output} = await productSummaryPrompt(promptInput);

    if (!output) {
      throw new Error('Failed to fetch and summarize product data.');
    }

    return {
      productName: productDetails.title || output.productName,
      productDescription: productDetails.description || output.productDescription,
      productPrice: productDetails.price || output.productPrice,
      productAvailability: productDetails.availability || output.productAvailability,
      productImage: productDetails.image || output.productImage,
    };
  }
);
