import type { Product } from '@/types';
import { ProductCard } from './product-card';
import { PackageOpen } from 'lucide-react';

type ProductListProps = {
  products: Product[];
  onUpdateProduct: (product: Product) => void;
  onToggleBest: (productId: string) => void;
  onDeleteProduct: (productId: string) => void;
};

export function ProductList({
  products,
  onUpdateProduct,
  onToggleBest,
  onDeleteProduct
}: ProductListProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
        <PackageOpen className="w-16 h-16 text-muted-foreground" />
        <h3 className="mt-4 text-xl font-semibold">No Products Yet</h3>
        <p className="mt-2 text-muted-foreground">
          Add a product by pasting a URL above to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onUpdate={onUpdateProduct}
          onToggleBest={onToggleBest}
          onDelete={onDeleteProduct}
        />
      ))}
    </div>
  );
}
