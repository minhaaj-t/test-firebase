'use server';

import { z } from 'zod';
import { generateCreativeDescriptions } from '@/ai/flows/generate-creative-descriptions';
import { fetchProductData } from '@/ai/flows/fetch-product-data';
import { generateProductData } from '@/ai/flows/generate-product-data';
import { generateEcommContent } from '@/ai/flows/generate-ecomm-content';

const formSchema = z.object({
  productName: z.string().min(3, { message: 'Please enter a valid product name.' }),
});

type ActionState = {
  message: string;
  descriptions?: string[];
  productName?: string;
  errors?: {
    productName?: string[];
    productUrl?: string[];
  };
};

export async function generateCreativeDescriptionsAction(
  geminiApiKey: string,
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
    const result = await generateCreativeDescriptions({ productName, geminiApiKey });
    return {
      message: 'Descriptions generated successfully.',
      descriptions: result.descriptions,
      productName: productName,
    };
  } catch (error) {
    console.error('Error generating creative descriptions:', error);
    return { 
        message: `An error occurred while generating descriptions: ${(error as Error).message}`,
        productName: productName,
    };
  }
}

const fetchProductDataFormSchema = z.object({
  productUrl: z.string().url({ message: 'Please enter a valid URL.' }),
});

type FetchProductDataActionState = {
  message: string;
  productData?: {
    title: string;
    description: string;
    brand: string;
    category: string;
    productDescription: string;
    productPrice: string;
    productAvailability: string;
    productImage: string;
  };
  errors?: {
    productUrl?: string[];
  };
};

export async function fetchAndPopulateProductDataAction(
  geminiApiKey: string,
  prevState: FetchProductDataActionState | null,
  formData: FormData
): Promise<FetchProductDataActionState> {
  const validatedFields = fetchProductDataFormSchema.safeParse({
    productUrl: formData.get('productUrl'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid URL',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const productUrl = validatedFields.data.productUrl;

  try {
    const scrapedData = await fetchProductData({ url: productUrl });
    const generatedData = await generateProductData({ productName: scrapedData.title, geminiApiKey });

    return {
      message: 'Product data fetched and populated successfully.',
      productData: {
        ...scrapedData,
        ...generatedData,
      },
    };
  } catch (error) {
    console.error('Error fetching and populating product data:', error);
    return { 
      message: `An error occurred while fetching and populating product data: ${(error as Error).message}`,
    };
  }
}

type GenerateEcommContentActionState = {
  message: string;
  ecommContent?: {
    brands: string[];
    categories: string[];
    variants: string[];
  };
};

export async function generateEcommContentAction(
  prevState: GenerateEcommContentActionState | null,
  formData: FormData
): Promise<GenerateEcommContentActionState> {
  try {
    const result = await generateEcommContent({});
    return {
      message: 'E-commerce content generated successfully.',
      ecommContent: result,
    };
  } catch (error) {
    console.error('Error generating e-commerce content:', error);
    return { 
      message: `An error occurred while generating e-commerce content: ${(error as Error).message}`,
    };
  }
}
