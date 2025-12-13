import type { GenerateProductDataOutput } from '@/ai/flows/generate-product-data';

export type Product = GenerateProductDataOutput & {
  id: string;
  isBest: boolean;
  productName: string;
  productUrl: string;
};
