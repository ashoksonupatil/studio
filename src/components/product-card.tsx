import Link from "next/link";
import Image from "next/image";
import { type Product } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "./ui/button";
import { Eye, Tag } from "lucide-react";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const image = PlaceHolderImages.find(img => img.id === product.imageId);

  return (
    <Link href={`/product/${product.slug}`} className="group">
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/20">
        <CardHeader className="p-0">
          {image && (
            <div className="aspect-w-4 aspect-h-3 relative overflow-hidden">
              <Image
                src={image.imageUrl}
                alt={product.name}
                fill
                data-ai-hint={image.imageHint}
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          )}
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="text-lg font-headline leading-tight mb-2 group-hover:text-primary transition-colors">
            {product.name}
          </CardTitle>
          <p className="text-sm text-muted-foreground">{product.brand}</p>
        </CardContent>
        <CardFooter className="p-4 flex justify-between items-center">
          <div className="flex items-center font-bold text-lg">
            <Tag className="h-4 w-4 mr-2 text-primary" />
            <span>${product.price.toFixed(2)}</span>
          </div>
          <Button variant="outline" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
            <Eye className="mr-2 h-4 w-4" />
            View
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
