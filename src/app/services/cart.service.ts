import { Injectable, computed, signal, effect } from '@angular/core';
import { Product } from '../models/product';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSignal = signal<CartItem[]>(this.loadCart());

  cartItems = this.cartItemsSignal.asReadonly();
  
  cartCount = computed(() => {
    return this.cartItemsSignal().reduce((acc, item) => acc + item.quantity, 0);
  });

  cartSubtotal = computed(() => {
    return this.cartItemsSignal().reduce((acc, item) => acc + (item.product.priceSale * item.quantity), 0);
  });

  constructor() {
    effect(() => {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('bitbox_cart', JSON.stringify(this.cartItemsSignal()));
      }
    });
  }

  private loadCart(): CartItem[] {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = localStorage.getItem('bitbox_cart');
      if (saved) {
         try {
           return JSON.parse(saved);
         } catch {
           return [];
         }
      }
    }
    return [];
  }

  addToCart(product: Product, quantity = 1) {
    this.cartItemsSignal.update(items => {
      const existing = items.find(i => i.product.id === product.id);
      if (existing) {
        return items.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i);
      } else {
        return [...items, { product, quantity }];
      }
    });
  }

  updateQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    this.cartItemsSignal.update(items => 
      items.map(i => i.product.id === productId ? { ...i, quantity } : i)
    );
  }

  removeFromCart(productId: number) {
    this.cartItemsSignal.update(items => items.filter(i => i.product.id !== productId));
  }

  clearCart() {
    this.cartItemsSignal.set([]);
  }
}
