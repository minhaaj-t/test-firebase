'use server';

import { z } from 'zod';
import { generateProductData, GenerateProductDataOutput } from '@/ai/flows/generate-product-data';

const formSchema = z.object({
  productName: z.string().min(3, { message: 'Please enter a valid product name.' }),
});

type ActionState = {
  message: string;
  product?: GenerateProductDataOutput;
  productName?: string;
  errors?: {
    productName?: string[];
  };
};

export async function addProductAction(
  prevState: ActionState | null,
  formData: FormData
): Promise<ActionState> {
  const validatedFields = formSchema.safeParse({
    productName: formData.get('productName'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid product name',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const productData = await generateProductData({
      productName: validatedFields.data.productName,
    });
    return {
      message: 'Product added successfully.',
      product: productData,
      productName: validatedFields.data.productName,
    };
  } catch (error) {
    console.error(error);
    return { message: 'An error occurred while generating product data.' };
  }
}
