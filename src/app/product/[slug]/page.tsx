import { getProductBySlug, type Product } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProductCustomizer } from "./product-customizer";

type ProductPageProps = {
  params: {
    slug: string;
  };
};

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === product.imageId);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <Card className="overflow-hidden shadow-2xl">
            <div className="aspect-w-4 aspect-h-3 relative">
              {image && (
                <Image
                  src={image.imageUrl}
                  alt={product.name}
                  fill
                  data-ai-hint={image.imageHint}
                  className="object-cover"
                  priority
                />
              )}
            </div>
          </Card>
        </div>
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex gap-4 items-center">
              <Badge variant="secondary">{product.category}</Badge>
              <p className="text-sm text-muted-foreground">{product.brand}</p>
            </div>
            <h1 className="text-4xl font-bold font-headline text-primary">
              {product.name}
            </h1>
            <p className="text-lg text-muted-foreground">
              {product.description}
            </p>
          </div>
          
          <ProductCustomizer product={product} />

        </div>
      </div>
    </div>
  );
}
