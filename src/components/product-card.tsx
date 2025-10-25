import Link from "next/link";
import Image from "next/image";
import { type Product } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import { Heart } from "lucide-react";
import { Button } from "./ui/button";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const image = PlaceHolderImages.find(img => img.id === product.imageId);

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 border-transparent hover:border-border hover:shadow-xl">
        <div className="relative">
          {image && (
            <div className="aspect-[3/4] relative overflow-hidden">
              <Image
                src={image.imageUrl}
                alt={product.name}
                fill
                data-ai-hint={image.imageHint}
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          )}
           <Button variant="outline" size="icon" className="absolute top-2 right-2 h-8 w-8 bg-background/80 hover:bg-background backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
              <Heart className="h-4 w-4" />
              <span className="sr-only">Wishlist</span>
            </Button>
        </div>
        <CardContent className="p-3 text-left">
          <p className="text-sm font-bold text-foreground">{product.brand}</p>
          <p className="text-sm text-muted-foreground truncate">{product.name}</p>
          <p className="text-sm font-bold mt-1">₹{product.price.toFixed(2)}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
