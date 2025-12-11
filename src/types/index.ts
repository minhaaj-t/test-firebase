import type { FetchAndSummarizeProductDataOutput } from '@/ai/flows/fetch-and-summarize-product-data';

export type Product = FetchAndSummarizeProductDataOutput & {
  id: string;
  isBest: boolean;
  productUrl: string;
};
