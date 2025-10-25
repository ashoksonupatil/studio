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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type ProductGridProps = {
  allProducts: Product[];
};

type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'rating';

export function ProductGrid({ allProducts }: ProductGridProps) {
  const searchParams = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(allProducts);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [sortOption, setSortOption] = useState<SortOption>('newest');
  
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
    let products = [...allProducts];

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
    
    switch (sortOption) {
      case 'price-asc':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        products.sort((a, b) => b.price - a.price);
        break;
      // case 'rating':
      //   products.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      //   break;
      case 'newest':
      default:
        // Assuming products are already somewhat sorted by newest if they have IDs
        products.sort((a, b) => parseInt(b.id) - parseInt(a.id));
        break;
    }

    setFilteredProducts(products);
  }, [searchTerm, selectedCategories, selectedBrands, priceRange, allProducts, sortOption]);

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
            setSelectedCategories(initialCategory ? [initialCategory] : []);
            setSelectedBrands([]);
            setPriceRange([maxPrice]);
        }}
      >
        <X className="mr-2 h-4 w-4" /> Clear Filters
      </Button>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
      <aside className="hidden lg:block lg:col-span-1 sticky top-24">
        <h2 className="text-lg font-bold mb-4">FILTERS</h2>
        <Filters />
      </aside>
      
      <main className="lg:col-span-4">
        <div className="flex justify-between items-center mb-4">
          <div className="lg:hidden">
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
          <div className="text-sm text-muted-foreground">{filteredProducts.length} items found</div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                Sort by: {sortOption.replace('-', ' ')}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onSelect={() => setSortOption('newest')}>Newest</DropdownMenuItem>
              {/* <DropdownMenuItem onSelect={() => setSortOption('rating')}>Rating</DropdownMenuItem> */}
              <DropdownMenuItem onSelect={() => setSortOption('price-asc')}>Price: Low to High</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setSortOption('price-desc')}>Price: High to Low</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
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
