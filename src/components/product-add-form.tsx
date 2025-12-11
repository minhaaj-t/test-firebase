'use client';

import { useEffect, useRef } from 'react';
import { useActionState } from 'react';
import type { FetchAndSummarizeProductDataOutput } from '@/ai/flows/fetch-and-summarize-product-data';
import { addProductAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link, Loader2 } from 'lucide-react';

type ProductAddFormProps = {
  onAddProduct: (
    productData: FetchAndSummarizeProductDataOutput,
    url: string
  ) => void;
};

export function ProductAddForm({ onAddProduct }: ProductAddFormProps) {
  const [state, formAction, isPending] = useActionState(addProductAction, null);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.message && !state.product) {
       toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
    if (state?.product && state?.productUrl) {
      toast({
        title: 'Success!',
        description: 'Product has been added to your cart.',
      });
      onAddProduct(state.product, state.productUrl);
      formRef.current?.reset();
    }
  }, [state, onAddProduct, toast]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add a New Product</CardTitle>
        <CardDescription>
          Paste a product URL below to automatically fetch its details.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={formAction} className="flex flex-col sm:flex-row items-start gap-2">
          <div className="w-full relative flex items-center">
             <Link className="absolute left-3 w-5 h-5 text-muted-foreground" />
             <Input
                name="productUrl"
                type="url"
                placeholder="https://example.com/product-page"
                className="pl-10 w-full"
                required
              />
          </div>
          <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Fetching...
              </>
            ) : (
              'Add Product'
            )}
          </Button>
        </form>
         {state?.errors?.productUrl && (
          <p className="text-sm text-destructive mt-2">{state.errors.productUrl[0]}</p>
        )}
      </CardContent>
    </Card>
  );
}
