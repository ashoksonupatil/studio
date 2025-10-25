"use client";

import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { type Product } from '@/lib/data';
import { ProductCard } from './product-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Button } from './ui/button';
import { Filter, X } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';

type ProductGridProps = {
  allProducts: Product[];
};

export function ProductGrid({ allProducts }: ProductGridProps) {
  const searchParams = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(allProducts);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  
  const initialCategory = searchParams.get('category');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(initialCategory ? [initialCategory] : []);
  
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number]>([400000]);

  const brands = useMemo(() => Array.from(new Set(allProducts.map(p => p.brand))), [allProducts]);
  const categories = useMemo(() => Array.from(new Set(allProducts.map(p => p.category))), [allProducts]);
  const maxPrice = useMemo(() => Math.max(...allProducts.map(p => p.price)), [allProducts]);

  useEffect(() => {
    // This effect listens to URL changes for search term
    const query = searchParams.get('q') || '';
    setSearchTerm(query);
  }, [searchParams]);

  useEffect(() => {
    let products = allProducts;

    if (searchTerm) {
      products = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategories.length > 0) {
      products = products.filter(p => selectedCategories.includes(p.category));
    }

    if (selectedBrands.length > 0) {
      products = products.filter(p => selectedBrands.includes(p.brand));
    }

    products = products.filter(p => p.price <= priceRange[0]);

    setFilteredProducts(products);
  }, [searchTerm, selectedCategories, selectedBrands, priceRange, allProducts]);

  useEffect(() => {
    setPriceRange([maxPrice]);
  }, [maxPrice]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleBrandChange = (brand: string) => {
    setSelectedBrands(prev =>
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };
  
  const Filters = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle className="font-headline text-lg">Category</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {categories.map(category => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`cat-${category}`}
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => handleCategoryChange(category)}
              />
              <Label htmlFor={`cat-${category}`} className="cursor-pointer">{category}</Label>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="font-headline text-lg">Brand</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {brands.map(brand => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={selectedBrands.includes(brand)}
                onCheckedChange={() => handleBrandChange(brand)}
              />
              <Label htmlFor={`brand-${brand}`} className="cursor-pointer">{brand}</Label>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="font-headline text-lg">Price</CardTitle></CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-4">
            <Label>Max Price:</Label>
            <span className="font-bold text-primary">₹{priceRange[0]}</span>
          </div>
          <Slider
            value={priceRange}
            onValueChange={(value) => setPriceRange(value as [number])}
            max={maxPrice}
            step={1000}
          />
        </CardContent>
      </Card>
      
      <Button 
        variant="outline" 
        className="w-full"
        onClick={() => {
            setSelectedCategories([]);
            setSelectedBrands([]);
            setPriceRange([maxPrice]);
        }}
      >
        <X className="mr-2 h-4 w-4" /> Clear Filters
      </Button>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
      <aside className="hidden md:block md:col-span-1 sticky top-24">
        <Filters />
      </aside>

      <div className="md:hidden mb-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline"><Filter className="mr-2 h-4 w-4" /> Filters</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader><SheetTitle>Filter Products</SheetTitle></SheetHeader>
            <div className="py-4">
                <Filters />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <main className="md:col-span-3">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h2 className="text-2xl font-bold font-headline mb-2">No Products Found</h2>
            <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </main>
    </div>
  );
}
