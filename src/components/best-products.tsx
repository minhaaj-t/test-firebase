'use client';
import Image from 'next/image';
import type { Product } from '@/types';
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';

export function BestProducts({ products }: { products: Product[] }) {
  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent>
        {products.map((product) => (
          <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3">
             <a href={product.productUrl} target="_blank" rel="noopener noreferrer" className="block group">
              <Card className="overflow-hidden h-full transition-all duration-300 group-hover:shadow-xl group-hover:border-primary/50">
                <CardContent className="p-0">
                  <div className="aspect-video relative">
                    <Image
                      src={product.productImage}
                      alt={product.productName}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint="product image"
                    />
                    <div className="absolute top-0 right-0 m-2">
                        <Badge>Best</Badge>
                    </div>
                     <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <ExternalLink className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-base truncate group-hover:text-primary">{product.productName}</h3>
                    <div className="flex justify-between items-center mt-1">
                      <p className="text-sm text-muted-foreground">{product.productPrice}</p>
                      <Badge variant={product.productAvailability === 'In Stock' ? 'secondary' : 'destructive'} className="capitalize">
                          {product.productAvailability}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </a>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden sm:flex" />
      <CarouselNext className="hidden sm:flex" />
    </Carousel>
  )
}
