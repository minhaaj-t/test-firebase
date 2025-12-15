'use server';

import {initializeGenkit} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEcommContentInputSchema = z.object({
  // No specific input for now, but can be extended if the user specifies a particular focus
});
export type GenerateEcommContentInput = z.infer<typeof GenerateEcommContentInputSchema>;

const GenerateEcommContentOutputSchema = z.object({
  brands: z.array(z.string()).describe('A list of common e-commerce brand names.'),
  categories: z.array(z.string()).describe('A list of common e-commerce product categories.'),
  variants: z.array(z.string()).describe('A list of common product variants (e.g., Size, Color, Material) and their example values.'),
});
export type GenerateEcommContentOutput = z.infer<typeof GenerateEcommContentOutputSchema>;

export async function generateEcommContent(input: GenerateEcommContentInput): Promise<GenerateEcommContentOutput> {
  const ai = initializeGenkit();

  const ecommContentPrompt = ai.definePrompt({
    name: 'ecommContentPrompt',
    input: {schema: GenerateEcommContentInputSchema},
    output: {schema: GenerateEcommContentOutputSchema},
    prompt: `You are an AI assistant specialized in e-commerce. Your task is to generate short, distinct examples for brands, categories, and product variants that are commonly found across various e-commerce platforms.

    Generate 10 examples for each of the following, ensuring each example is concise and standalone:

    - **Brands**: Provide popular or representative brand names.
    - **Categories**: Provide common product categories (e.g., Electronics, Clothing, Home & Kitchen).
    - **Variants**: Provide examples of variant types and a few possible values for each (e.g., "Color: Red, Blue, Green", "Size: S, M, L, XL").

    Return the results in a JSON object with three keys: "brands", "categories", and "variants", each containing an array of strings.
    `,
  });

  const generateEcommContentFlow = ai.defineFlow(
    {
      name: 'generateEcommContentFlow',
      inputSchema: GenerateEcommContentInputSchema,
      outputSchema: GenerateEcommContentOutputSchema,
    },
    async input => {
      const {output} = await ecommContentPrompt(input);

      if (!output) {
        throw new Error('Failed to generate e-commerce content.');
      }

      return output;
    }
  );

  return generateEcommContentFlow(input);
}
