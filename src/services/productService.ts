import { apiService } from './api';
import type { Product, ProductFilters, SearchParams } from '@/types';

// TODO: Implement product service for all product-related API calls
// This service should handle:
// - Fetching products with filters and pagination
// - Getting individual product details
// - Searching products
// - Getting featured products
// - Getting related products

class ProductService {
  // TODO: Implement getProducts method with filters and pagination
  async getProducts(params: {
    filters?: ProductFilters;
    page?: number;
    limit?: number;
    sortBy?: string;
  } = {}) {
    const queryParams = new URLSearchParams();
    
    if (params.filters) {
      Object.entries(params.filters).forEach(([key, value]) => {
        if (value !== undefined && value !== '') {
          queryParams.append(key, String(value));
        }
      });
    }
    
    if (params.page) queryParams.append('page', String(params.page));
    if (params.limit) queryParams.append('limit', String(params.limit));
    if (params.sortBy) queryParams.append('sortBy', params.sortBy);

    const endpoint = `/products?${queryParams.toString()}`;
    return apiService.get<{
      products: Product[];
      total: number;
      page: number;
      totalPages: number;
    }>(endpoint);
  }

  // TODO: Implement getProductById method
  async getProductById(id: string) {
    return apiService.get<Product>(`/products/${id}`);
  }

  // TODO: Implement searchProducts method
  async searchProducts(params: {
    query: string;
    filters?: ProductFilters;
    sortBy?: string;
  }) {
    const queryParams = new URLSearchParams();
    queryParams.append('q', params.query);
    
    if (params.filters) {
      Object.entries(params.filters).forEach(([key, value]) => {
        if (value !== undefined && value !== '') {
          queryParams.append(key, String(value));
        }
      });
    }
    
    if (params.sortBy) queryParams.append('sortBy', params.sortBy);

    const endpoint = `/products/search?${queryParams.toString()}`;
    return apiService.get<{
      products: Product[];
      total: number;
      query: string;
    }>(endpoint);
  }

  // TODO: Implement getFeaturedProducts method
  async getFeaturedProducts(limit: number = 8) {
    return apiService.get<Product[]>(`/products/featured?limit=${limit}`);
  }

  // TODO: Implement getRelatedProducts method
  async getRelatedProducts(productId: string, limit: number = 4) {
    return apiService.get<Product[]>(`/products/${productId}/related?limit=${limit}`);
  }

  // TODO: Implement getProductSuggestions method
  async getProductSuggestions(query: string, limit: number = 5) {
    return apiService.get<string[]>(`/products/suggestions?q=${encodeURIComponent(query)}&limit=${limit}`);
  }

  // TODO: Implement getCategories method
  async getCategories() {
    return apiService.get<{ id: string; name: string; count: number }[]>('/categories');
  }

  // TODO: Implement getColors method
  async getColors() {
    return apiService.get<{ id: string; name: string; hex: string; count: number }[]>('/colors');
  }
}

export const productService = new ProductService();
