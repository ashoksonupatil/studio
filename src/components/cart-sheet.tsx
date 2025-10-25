"use client"

import { useCart } from "@/hooks/use-cart";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "./ui/button";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";

export function CartSheet({ children }: { children: React.ReactNode }) {
  const { cartItems, cartTotal, cartCount, updateItemQuantity, removeItem, clearCart } = useCart();

  const getOptionsKey = (options: Record<string, string>) => {
    return Object.entries(options).sort().map(([key, value]) => `${key}:${value}`).join('|');
  }

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="font-headline text-2xl">Shopping Cart ({cartCount})</SheetTitle>
        </SheetHeader>
        {cartItems.length > 0 ? (
          <>
            <ScrollArea className="flex-grow my-4 pr-6">
              <div className="flex flex-col gap-6">
                {cartItems.map((item) => {
                  const image = PlaceHolderImages.find(img => img.id === item.product.imageId);
                  const optionsKey = getOptionsKey(item.selectedOptions);
                  return (
                    <div key={item.product.id + optionsKey} className="flex gap-4">
                      <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md">
                        {image && (
                          <Image
                            src={image.imageUrl}
                            alt={item.product.name}
                            fill
                            data-ai-hint={image.imageHint}
                            className="object-cover"
                          />
                        )}
                      </div>
                      <div className="flex flex-col flex-grow">
                        <h3 className="font-semibold text-base">{item.product.name}</h3>
                        <div className="text-sm text-muted-foreground">
                            {Object.entries(item.selectedOptions).map(([key, value]) => (
                                <div key={key}>{key}: {value}</div>
                            ))}
                        </div>
                        <div className="flex items-center justify-between mt-auto">
                            <div className="flex items-center gap-2">
                                <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => updateItemQuantity(item.product.id, optionsKey, item.quantity - 1)}><Minus className="h-4 w-4" /></Button>
                                <Input type="number" value={item.quantity} readOnly className="h-8 w-12 text-center" />
                                <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => updateItemQuantity(item.product.id, optionsKey, item.quantity + 1)}><Plus className="h-4 w-4" /></Button>
                            </div>
                            <Button size="icon" variant="ghost" className="text-muted-foreground hover:text-destructive" onClick={() => removeItem(item.product.id, optionsKey)}>
                                <Trash2 className="h-5 w-5" />
                            </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
            <SheetFooter className="mt-auto flex flex-col gap-4">
              <Separator />
              <div className="flex justify-between items-center font-bold text-lg">
                <span>Subtotal</span>
                <span>₹{cartTotal.toFixed(2)}</span>
              </div>
              <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                Checkout
              </Button>
              <Button variant="outline" onClick={clearCart}>Clear Cart</Button>
            </SheetFooter>
          </>
        ) : (
          <div className="flex-grow flex flex-col items-center justify-center gap-4 text-center">
            <ShoppingCart className="h-24 w-24 text-muted-foreground/50" />
            <h3 className="font-headline text-2xl">Your Cart is Empty</h3>
            <p className="text-muted-foreground">Add some tech to your cart to get started.</p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
