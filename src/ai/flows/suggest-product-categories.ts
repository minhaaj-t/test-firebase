'use server';

/**
 * @fileOverview A product category suggestion AI agent.
 *
 * - suggestProductCategories - A function that suggests product categories based on a product description.
 * - SuggestProductCategoriesInput - The input type for the suggestProductCategories function.
 * - SuggestProductCategoriesOutput - The return type for the suggestProductCategories function.
 */

import {initializeGenkit} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProductCategoriesInputSchema = z.object({
  productDescription: z
    .string()
    .describe('The description of the product for which categories are suggested.'),
  geminiApiKey: z.string().optional().describe('Optional Gemini API Key.'),
});
export type SuggestProductCategoriesInput = z.infer<
  typeof SuggestProductCategoriesInputSchema
>;

const SuggestProductCategoriesOutputSchema = z.object({
  categories: z
    .array(z.string())
    .describe('An array of suggested product categories.'),
});
export type SuggestProductCategoriesOutput = z.infer<
  typeof SuggestProductCategoriesOutputSchema
>;

export async function suggestProductCategories(
  input: SuggestProductCategoriesInput
): Promise<SuggestProductCategoriesOutput> {
  const ai = initializeGenkit(input.geminiApiKey);

  const prompt = ai.definePrompt({
    name: 'suggestProductCategoriesPrompt',
    input: {schema: SuggestProductCategoriesInputSchema},
    output: {schema: SuggestProductCategoriesOutputSchema},
    prompt: `Suggest relevant product categories for the following product description:\
\
{{{productDescription}}}`,
  });

  const suggestProductCategoriesFlow = ai.defineFlow(
    {
      name: 'suggestProductCategoriesFlow',
      inputSchema: SuggestProductCategoriesInputSchema,
      outputSchema: SuggestProductCategoriesOutputSchema,
    },
    async input => {
      const {output} = await prompt(input);
      return output!;
    }
  );
  return suggestProductCategoriesFlow(input);
}