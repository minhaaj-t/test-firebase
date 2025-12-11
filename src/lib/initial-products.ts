import data from './placeholder-images.json';
import type { Product } from '@/types';

export const initialProducts: Product[] = data.products.map((p: any) => ({
  id: p.id,
  productName: p.name,
  productDescription: p.description,
  productPrice: p.price,
  productAvailability: p.availability,
  productImage: p.imageUrl,
  isBest: p.isBest,
  productUrl: p.url,
}));
