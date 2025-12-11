'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Product } from '@/types';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Edit, Trash2, ExternalLink } from 'lucide-react';
import { EditProductDialog } from './edit-product-dialog';
import { cn } from '@/lib/utils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

type ProductCardProps = {
  product: Product;
  onUpdate: (product: Product) => void;
  onToggleBest: (productId: string) => void;
  onDelete: (productId: string) => void;
};

export function ProductCard({ product, onUpdate, onToggleBest, onDelete }: ProductCardProps) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  return (
    <>
      <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg leading-tight">{product.productName}</CardTitle>
          <CardDescription className="flex items-center gap-2 text-xs">
            {product.productPrice}
            <Badge variant={product.productAvailability === 'In Stock' ? 'secondary' : 'destructive'} className="capitalize">
              {product.productAvailability}
            </Badge>
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow space-y-4">
          <div className="aspect-video relative rounded-md overflow-hidden">
             <Image
              src={product.productImage}
              alt={product.productName}
              fill
              className="object-cover"
              data-ai-hint="product image"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {product.productDescription}
          </p>
        </CardContent>
        <CardFooter className="flex-col sm:flex-row justify-between items-stretch sm:items-center gap-2">
            <div className="flex gap-2">
               <Button
                variant="ghost"
                size="icon"
                onClick={() => onToggleBest(product.id)}
                aria-label={product.isBest ? "Unmark as best" : "Mark as best"}
                >
                <Star className={cn('h-5 w-5', product.isBest ? 'fill-yellow-400 text-yellow-500' : 'text-muted-foreground')} />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => setIsEditDialogOpen(true)}>
                    <Edit className="h-5 w-5 text-muted-foreground" />
                    <span className="sr-only">Edit</span>
                </Button>
                 <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-5 w-5 text-destructive/80" />
                       <span className="sr-only">Delete</span>
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete this product from your curated list.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => onDelete(product.id)} className={cn(buttonVariants({variant: "destructive"}))}>
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
            </div>
             <Button asChild variant="outline" size="sm">
                <a href={product.productUrl} target="_blank" rel="noopener noreferrer">
                    Visit Store
                    <ExternalLink className="ml-2 h-4 w-4" />
                </a>
             </Button>
        </CardFooter>
      </Card>
      <EditProductDialog
        product={product}
        isOpen={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        onSave={onUpdate}
      />
    </>
  );
}
