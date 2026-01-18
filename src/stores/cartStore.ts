import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { cartService } from '@/services/cartService';
import type { CartItem, Cart } from '@/types';

// TODO: Implement cart store using Zustand for state management
// This store should handle:
// - Cart items state
// - Cart totals calculation
// - Add/remove/update item actions
// - Persistence across sessions
// - Loading and error states

interface CartState {
  // State
  items: CartItem[];
  loading: boolean;
  error: string | null;
  
  // Computed values
  itemCount: number;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  
  // Actions
  addItem: (item: Omit<CartItem, 'id'>) => Promise<void>;
  updateItemQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  loadCart: () => Promise<void>;
  syncCart: () => Promise<void>;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      // Initial state
      items: [],
      loading: false,
      error: null,
      
      // Computed values
      get itemCount() {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
      
      get subtotal() {
        return get().items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      },
      
      get tax() {
        return get().subtotal * 0.08; // 8% tax
      },
      
      get shipping() {
        return get().subtotal > 100 ? 0 : 10; // Free shipping over $100
      },
      
      get total() {
        return get().subtotal + get().tax + get().shipping;
      },
      
      // TODO: Implement addItem action
      addItem: async (item) => {
        set({ loading: true, error: null });
        
        try {
          const response = await cartService.addItem({
            productId: item.productId,
            size: item.size,
            quantity: item.quantity,
          });
          
          if (response.success) {
            set((state) => ({
              items: [...state.items, response.data],
              loading: false,
            }));
          } else {
            set({ error: response.message || 'Failed to add item to cart', loading: false });
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to add item to cart',
            loading: false 
          });
        }
      },
      
      // TODO: Implement updateItemQuantity action
      updateItemQuantity: async (itemId, quantity) => {
        if (quantity < 1) return;
        
        set({ loading: true, error: null });
        
        try {
          const response = await cartService.updateItemQuantity(itemId, quantity);
          
          if (response.success) {
            set((state) => ({
              items: state.items.map(item => 
                item.id === itemId ? { ...item, quantity } : item
              ),
              loading: false,
            }));
          } else {
            set({ error: response.message || 'Failed to update item quantity', loading: false });
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to update item quantity',
            loading: false 
          });
        }
      },
      
      // TODO: Implement removeItem action
      removeItem: async (itemId) => {
        set({ loading: true, error: null });
        
        try {
          const response = await cartService.removeItem(itemId);
          
          if (response.success) {
            set((state) => ({
              items: state.items.filter(item => item.id !== itemId),
              loading: false,
            }));
          } else {
            set({ error: response.message || 'Failed to remove item from cart', loading: false });
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to remove item from cart',
            loading: false 
          });
        }
      },
      
      // TODO: Implement clearCart action
      clearCart: async () => {
        set({ loading: true, error: null });
        
        try {
          const response = await cartService.clearCart();
          
          if (response.success) {
            set({ items: [], loading: false });
          } else {
            set({ error: response.message || 'Failed to clear cart', loading: false });
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to clear cart',
            loading: false 
          });
        }
      },
      
      // TODO: Implement loadCart action
      loadCart: async () => {
        set({ loading: true, error: null });
        
        try {
          const response = await cartService.getCart();
          
          if (response.success) {
            set({ items: response.data.items, loading: false });
          } else {
            set({ error: response.message || 'Failed to load cart', loading: false });
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to load cart',
            loading: false 
          });
        }
      },
      
      // TODO: Implement syncCart action for offline/online sync
      syncCart: async () => {
        try {
          await cartService.syncLocalCart();
          await get().loadCart();
        } catch (error) {
          console.error('Failed to sync cart:', error);
        }
      },
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ items: state.items }),
    }
  )
);
