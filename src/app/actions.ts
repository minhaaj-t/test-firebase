'use server';

import { z } from 'zod';
import { fetchAndSummarizeProductData, FetchAndSummarizeProductDataOutput } from '@/ai/flows/fetch-and-summarize-product-data';

const formSchema = z.object({
  productUrl: z.string().url({ message: 'Please enter a valid URL.' }),
});

type ActionState = {
  message: string;
  product?: FetchAndSummarizeProductDataOutput;
  productUrl?: string;
  errors?: {
    productUrl?: string[];
  };
};

export async function addProductAction(
  prevState: ActionState | null,
  formData: FormData
): Promise<ActionState> {
  const validatedFields = formSchema.safeParse({
    productUrl: formData.get('productUrl'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid URL',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const productData = await fetchAndSummarizeProductData({
      productUrl: validatedFields.data.productUrl,
    });
    return {
      message: 'Product added successfully.',
      product: productData,
      productUrl: validatedFields.data.productUrl,
    };
  } catch (error) {
    console.error(error);
    return { message: 'An error occurred while fetching product data.' };
  }
}
