import { ShoppingBasket } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
      <div className="container mx-auto flex items-center gap-2">
        <ShoppingBasket className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold tracking-tight text-foreground font-headline">
          CuratedCart
        </h1>
      </div>
    </header>
  );
}
