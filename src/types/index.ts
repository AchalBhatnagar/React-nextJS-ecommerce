// TODO: Define all TypeScript interfaces and types for the application
// This file should include:
// - Product related types
// - Cart related types
// - User related types
// - API response types
// - Component prop types

// Product Types
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[];
  description: string;
  specifications: Record<string, string>;
  category: string;
  color: string;
  size: string[];
  discount?: number;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductFilters {
  category?: string;
  color?: string;
  minPrice?: number;
  maxPrice?: number;
  discount?: boolean;
  inStock?: boolean;
}

export interface SearchParams {
  query: string;
  filters?: ProductFilters;
  sortBy?: string;
  page?: number;
  limit?: number;
}

// Cart Types
export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
  inStock: boolean;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
}

// User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  addresses: Address[];
  preferences: UserPreferences;
}

export interface Address {
  id: string;
  type: 'billing' | 'shipping';
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone?: string;
  isDefault: boolean;
}

export interface UserPreferences {
  currency: string;
  language: string;
  newsletter: boolean;
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
}

// Order Types
export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  shippingAddress: Address;
  billingAddress: Address;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

// Offer Types
export interface Offer {
  id: string;
  title: string;
  description: string;
  type: 'percentage' | 'fixed' | 'free_shipping';
  value: number;
  minOrderAmount?: number;
  validFrom: string;
  validTo: string;
  isActive: boolean;
  applicableProducts?: string[];
  applicableCategories?: string[];
}

export interface OfferBanner {
  id: string;
  title: string;
  description: string;
  image: string;
  link?: string;
  position: 'top' | 'middle' | 'bottom';
  isActive: boolean;
  validFrom: string;
  validTo: string;
}

// API Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Component Types
export interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onViewDetails?: (product: Product) => void;
  className?: string;
}

export interface CartItemProps {
  item: CartItem;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemove: (itemId: string) => void;
}

export interface FilterProps {
  filters: ProductFilters;
  onFilterChange: (filters: Partial<ProductFilters>) => void;
  categories: Category[];
  colors: Color[];
}

export interface SearchBarProps {
  query: string;
  onQueryChange: (query: string) => void;
  suggestions: string[];
  onSuggestionSelect: (suggestion: string) => void;
  placeholder?: string;
}

// Utility Types
export interface Category {
  id: string;
  name: string;
  slug: string;
  count: number;
  parentId?: string;
  children?: Category[];
}

export interface Color {
  id: string;
  name: string;
  hex: string;
  count: number;
}

export interface Size {
  id: string;
  name: string;
  value: string;
  available: boolean;
}

// Plugin Types
export interface Plugin {
  id: string;
  name: string;
  version: string;
  description: string;
  isActive: boolean;
  config: Record<string, any>;
}

export interface PluginConfig {
  plugins: Plugin[];
  onPluginToggle: (pluginId: string, isActive: boolean) => void;
  onPluginConfigure: (pluginId: string, config: Record<string, any>) => void;
}

// SEO Types
export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  image?: string;
  url?: string;
  type?: 'website' | 'product' | 'category';
}

// Error Types
export interface AppError {
  code: string;
  message: string;
  details?: Record<string, any>;
  timestamp: string;
}
