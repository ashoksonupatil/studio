import { AnimatedAds } from "@/components/animated-ads";
import { ProductGrid } from "@/components/product-grid";
import { products } from "@/lib/data";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <AnimatedAds />
      <ProductGrid allProducts={products} />
    </div>
  );
}
