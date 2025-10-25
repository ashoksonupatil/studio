"use client";

import { useState, useMemo } from 'react';
import { type Product } from "@/lib/data";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, Tag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type ProductCustomizerProps = {
  product: Product;
};

export function ProductCustomizer({ product }: ProductCustomizerProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    if (!product.customizable || !product.options) return {};
    return product.options.reduce((acc, option) => {
      acc[option.name] = option.values[0].label;
      return acc;
    }, {} as Record<string, string>);
  });

  const handleOptionChange = (optionName: string, value: string) => {
    setSelectedOptions(prev => ({ ...prev, [optionName]: value }));
  };

  const currentPrice = useMemo(() => {
    let price = product.price;
    if (product.customizable && product.options) {
      Object.entries(selectedOptions).forEach(([optionName, valueLabel]) => {
        const option = product.options!.find(opt => opt.name === optionName);
        const value = option?.values.find(val => val.label === valueLabel);
        if (value) {
          price += value.priceModifier;
        }
      });
    }
    return price;
  }, [product, selectedOptions]);

  const handleAddToCart = () => {
    addItem(product, quantity, selectedOptions);
  };

  return (
    <Card className="bg-card/50">
      <CardContent className="pt-6 space-y-6">
        {product.customizable && product.options && (
          <div className="space-y-6">
            {product.options.map(option => (
              <div key={option.name}>
                <Label className="text-lg font-medium font-headline">{option.name}</Label>
                <RadioGroup
                  value={selectedOptions[option.name]}
                  onValueChange={(value) => handleOptionChange(option.name, value)}
                  className="mt-2 grid grid-cols-2 md:grid-cols-3 gap-2"
                >
                  {option.values.map(value => (
                    <Label
                      key={value.label}
                      htmlFor={`${option.name}-${value.label}`}
                      className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary cursor-pointer transition-colors"
                    >
                       <RadioGroupItem value={value.label} id={`${option.name}-${value.label}`} className="sr-only" />
                      <span>{value.label}</span>
                      {value.priceModifier > 0 && (
                        <span className="text-xs text-muted-foreground">(+₹{value.priceModifier})</span>
                      )}
                    </Label>
                  ))}
                </RadioGroup>
              </div>
            ))}
            <Separator />
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2">
            <Tag className="h-6 w-6 text-primary" />
            <span className="text-3xl font-bold">₹{currentPrice.toFixed(2)}</span>
          </div>
          <Button size="lg" onClick={handleAddToCart} className="w-full sm:w-auto">
            <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
