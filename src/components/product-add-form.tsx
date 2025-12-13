'use client';

import { useEffect, useRef } from 'react';
import { useActionState } from 'react';
import type { GenerateProductDataOutput } from '@/ai/flows/generate-product-data';
import { addProductAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PackagePlus, Loader2 } from 'lucide-react';

type ProductAddFormProps = {
  onAddProduct: (
    productData: GenerateProductDataOutput,
    productName: string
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
    if (state?.product && state?.productName) {
      toast({
        title: 'Success!',
        description: 'Product has been added to your cart.',
      });
      onAddProduct(state.product, state.productName);
      formRef.current?.reset();
    }
  }, [state, onAddProduct, toast]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add a New Product</CardTitle>
        <CardDescription>
          Enter a product name below to automatically generate its details.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={formAction} className="flex flex-col sm:flex-row items-start gap-2">
          <div className="w-full relative flex items-center">
             <PackagePlus className="absolute left-3 w-5 h-5 text-muted-foreground" />
             <Input
                name="productName"
                type="text"
                placeholder="e.g. Modern Minimalist Desk Lamp"
                className="pl-10 w-full"
                required
              />
          </div>
          <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              'Add Product'
            )}
          </Button>
        </form>
         {state?.errors?.productName && (
          <p className="text-sm text-destructive mt-2">{state.errors.productName[0]}</p>
        )}
      </CardContent>
    </Card>
  );
}
