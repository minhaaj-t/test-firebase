'use client';

import { useState, useCallback } from 'react';
import type { Product } from '@/types';
import type { GenerateProductDataOutput } from '@/ai/flows/generate-product-data';
import { initialProducts } from '@/lib/initial-products';
import { Header } from '@/components/header';
import { ProductAddForm } from '@/components/product-add-form';
import { BestProducts } from '@/components/best-products';
import { ProductList } from '@/components/product-list';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const handleAddProduct = useCallback(
    (
      newProductData: GenerateProductDataOutput,
      productName: string
    ) => {
      const newProduct: Product = {
        ...newProductData,
        id: crypto.randomUUID(),
        isBest: false,
        productName: productName,
        productUrl: `https://example.com/product/${productName.toLowerCase().replace(/\s/g, '-')}`,
      };
      setProducts((prev) => [newProduct, ...prev]);
    },
    []
  );

  const handleUpdateProduct = useCallback((updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  }, []);

  const handleToggleBest = useCallback((productId: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, isBest: !p.isBest } : p
      )
    );
  }, []);

  const handleDeleteProduct = useCallback((productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  }, []);

  const bestProducts = products.filter((p) => p.isBest);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 container mx-auto">
        <ProductAddForm onAddProduct={handleAddProduct} />
        
        {bestProducts.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold tracking-tight mb-4">Best Products</h2>
            <BestProducts products={bestProducts} />
          </section>
        )}

        <Separator />
        
        <section>
          <h2 className="text-2xl font-bold tracking-tight mb-4">All Products</h2>
          <ProductList
            products={products}
            onUpdateProduct={handleUpdateProduct}
            onToggleBest={handleToggleBest}
            onDeleteProduct={handleDeleteProduct}
          />
        </section>
      </main>
    </div>
  );
}
