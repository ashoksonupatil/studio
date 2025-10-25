"use client";

import { createContext, useState, useEffect } from 'react';
import type { Product } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

export type CartItem = {
  product: Product;
  quantity: number;
  selectedOptions: Record<string, string>;
};

type CartContextType = {
  cartItems: CartItem[];
  addItem: (product: Product, quantity: number, selectedOptions: Record<string, string>) => void;
  removeItem: (productId: string, optionsKey: string) => void;
  updateItemQuantity: (productId: string, optionsKey: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
};

export const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      setCartItems(JSON.parse(storedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const getOptionsKey = (options: Record<string, string>) => {
    return Object.entries(options).sort().map(([key, value]) => `${key}:${value}`).join('|');
  }

  const addItem = (product: Product, quantity: number, selectedOptions: Record<string, string>) => {
    const optionsKey = getOptionsKey(selectedOptions);
    const existingItemIndex = cartItems.findIndex(
      (item) => item.product.id === product.id && getOptionsKey(item.selectedOptions) === optionsKey
    );

    if (existingItemIndex > -1) {
      const updatedCart = [...cartItems];
      updatedCart[existingItemIndex].quantity += quantity;
      setCartItems(updatedCart);
    } else {
      setCartItems([...cartItems, { product, quantity, selectedOptions }]);
    }

    toast({
      title: "Item added to cart",
      description: `${product.name} has been added to your cart.`,
      variant: "default",
    });
  };

  const removeItem = (productId: string, optionsKey: string) => {
    setCartItems(cartItems.filter(item => !(item.product.id === productId && getOptionsKey(item.selectedOptions) === optionsKey)));
    toast({
      title: "Item removed",
      description: "The item has been removed from your cart.",
      variant: "destructive",
    });
  };

  const updateItemQuantity = (productId: string, optionsKey: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, optionsKey);
      return;
    }
    setCartItems(
      cartItems.map(item =>
        item.product.id === productId && getOptionsKey(item.selectedOptions) === optionsKey ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const cartTotal = cartItems.reduce((acc, item) => {
    let itemPrice = item.product.price;
    if (item.product.customizable && item.product.options) {
      Object.entries(item.selectedOptions).forEach(([optionName, valueLabel]) => {
        const option = item.product.options!.find(opt => opt.name === optionName);
        const value = option?.values.find(val => val.label === valueLabel);
        if (value) {
          itemPrice += value.priceModifier;
        }
      });
    }
    return acc + itemPrice * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addItem,
        removeItem,
        updateItemQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
