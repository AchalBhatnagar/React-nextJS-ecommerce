import { apiService } from './api';
import type { CartItem, Cart } from '@/types';

// TODO: Implement cart service for all cart-related API calls
// This service should handle:
// - Getting cart items
// - Adding items to cart
// - Updating item quantities
// - Removing items from cart
// - Clearing cart
// - Cart persistence across sessions

class CartService {
  // TODO: Implement getCart method
  async getCart() {
    return apiService.get<Cart>('/cart');
  }

  // TODO: Implement addItem method
  async addItem(item: {
    productId: string;
    size: string;
    quantity: number;
  }) {
    return apiService.post<CartItem>('/cart/items', item);
  }

  // TODO: Implement updateItemQuantity method
  async updateItemQuantity(itemId: string, quantity: number) {
    return apiService.put<CartItem>(`/cart/items/${itemId}`, { quantity });
  }

  // TODO: Implement removeItem method
  async removeItem(itemId: string) {
    return apiService.delete(`/cart/items/${itemId}`);
  }

  // TODO: Implement clearCart method
  async clearCart() {
    return apiService.delete('/cart');
  }

  // TODO: Implement getCartItemCount method
  async getCartItemCount() {
    return apiService.get<{ count: number }>('/cart/count');
  }

  // TODO: Implement getCartTotal method
  async getCartTotal() {
    return apiService.get<{
      subtotal: number;
      tax: number;
      shipping: number;
      total: number;
    }>('/cart/total');
  }

  // TODO: Implement local storage fallback for offline functionality
  private getLocalCart(): CartItem[] {
    try {
      const localCart = localStorage.getItem('local_cart');
      return localCart ? JSON.parse(localCart) : [];
    } catch {
      return [];
    }
  }

  private setLocalCart(items: CartItem[]) {
    try {
      localStorage.setItem('local_cart', JSON.stringify(items));
    } catch (error) {
      console.error('Failed to save cart to local storage:', error);
    }
  }

  // TODO: Implement syncLocalCart method for offline/online sync
  async syncLocalCart() {
    const localCart = this.getLocalCart();
    if (localCart.length === 0) return;

    try {
      // TODO: Sync local cart items with server
      for (const item of localCart) {
        await this.addItem({
          productId: item.productId,
          size: item.size,
          quantity: item.quantity,
        });
      }
      
      // Clear local cart after successful sync
      this.setLocalCart([]);
    } catch (error) {
      console.error('Failed to sync local cart:', error);
    }
  }
}

export const cartService = new CartService();
