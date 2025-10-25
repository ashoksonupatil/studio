import { HeroSection } from "@/components/hero-section";
import { ProductGrid } from "@/components/product-grid";
import { products } from "@/lib/data";

export default function Home() {
  return (
    <>
      <HeroSection />
      <div className="container mx-auto px-4 py-8">
        <ProductGrid allProducts={products} />
      </div>
    </>
  );
}
