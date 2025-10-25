"use client";

import Link from "next/link";
import { Computer, Heart, Menu, PlusCircle, Search, ShoppingBag, User } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/hooks/use-cart";
import { CartSheet } from "./cart-sheet";

const navLinks = [
  { name: 'Laptops', href: '/?category=Laptops' },
  { name: 'Desktops', href: '/?category=Desktops' },
  { name: 'Parts', href: '/?category=Parts' },
  { name: 'Accessories', href: '/?category=Accessories' },
];

export function SiteHeader() {
  const { cartCount } = useCart();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set('q', term);
    } else {
      params.delete('q');
    }
    // Using window.history.replaceState to avoid re-rendering the whole page
    // and let the client component handle the filtering.
    window.history.replaceState(null, '', `${pathname}?${params.toString()}`);
  }, 300);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="pr-0 sm:max-w-xs">
            <nav className="flex flex-col gap-6 text-lg font-medium">
              <Link
                href="/"
                className="flex items-center space-x-2"
              >
                <Computer className="h-8 w-8 text-primary" />
                <span className="font-bold font-headline">TechWave</span>
              </Link>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "transition-colors hover:text-foreground/80",
                    pathname === link.href ? "text-foreground" : "text-foreground/60"
                  )}
                >
                  {link.name}
                </Link>
              ))}
               <Link href="/add-product" className="transition-colors hover:text-foreground/80 text-foreground/60">
                  Add Product
                </Link>
            </nav>
          </SheetContent>
        </Sheet>

        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Computer className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block font-headline">
              TechWave
            </span>
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "transition-colors hover:text-foreground/80",
                  pathname === link.href ? "text-foreground font-semibold" : "text-foreground/60"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
        
        <div className="flex flex-1 items-center justify-end space-x-2">
          <div className="flex-1 max-w-lg">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for products, brands and more"
                className="pl-9 bg-secondary/50 focus:bg-background"
                onChange={(e) => handleSearch(e.target.value)}
                defaultValue={searchParams.get('q') || ''}
              />
            </div>
          </div>
          <nav className="flex items-center gap-2">
            <Link href="/add-product">
              <Button variant="ghost" className="flex-col h-auto p-2">
                <PlusCircle className="h-5 w-5" />
                <span className="text-xs">Add</span>
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="ghost" className="flex-col h-auto p-2">
                <User className="h-5 w-5" />
                <span className="text-xs">Profile</span>
              </Button>
            </Link>
            <Link href="#">
              <Button variant="ghost" className="flex-col h-auto p-2">
                <Heart className="h-5 w-5" />
                <span className="text-xs">Wishlist</span>
              </Button>
            </Link>
            <CartSheet>
                <Button variant="ghost" className="relative flex-col h-auto p-2">
                  <ShoppingBag className="h-5 w-5" />
                  {cartCount > 0 && (
                    <span className="absolute top-0 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                      {cartCount}
                    </span>
                  )}
                  <span className="text-xs">Bag</span>
                </Button>
            </CartSheet>
          </nav>
        </div>
      </div>
    </header>
  );
}
