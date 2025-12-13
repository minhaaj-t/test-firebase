'use server';

import { z } from 'zod';
import { generateCreativeDescriptions } from '@/ai/flows/generate-creative-descriptions';

const formSchema = z.object({
  productName: z.string().min(3, { message: 'Please enter a valid product name.' }),
});

type ActionState = {
  message: string;
  descriptions?: string[];
  productName?: string;
  errors?: {
    productName?: string[];
  };
};

export async function generateCreativeDescriptionsAction(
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
  
  const productName = validatedFields.data.productName;

  try {
    const result = await generateCreativeDescriptions({ productName });
    return {
      message: 'Descriptions generated successfully.',
      descriptions: result.descriptions,
      productName: productName,
    };
  } catch (error) {
    console.error(error);
    return { 
        message: 'An error occurred while generating descriptions.',
        productName: productName,
    };
  }
}
