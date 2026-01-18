import { Product, Offer } from '@types/index';

// Mock Products Data
export function getMockProducts(): Product[] {
  return [
    {
      id: '1',
      name: 'Luxury Fashion Item 1',
      price: 299.99,
      originalPrice: 399.99,
      images: ['/placeholder-product.jpg'],
      description: 'A beautiful luxury fashion item with premium quality materials.',
      specifications: {
        Material: 'Premium Fabric',
        Color: 'Black',
        Size: 'One Size',
        Brand: 'YCompany',
      },
      category: 'clothing',
      color: 'black',
      size: ['S', 'M', 'L', 'XL'],
      discount: 25,
      inStock: true,
      rating: 4.5,
      reviewCount: 120,
      featured: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    },
    {
      id: '2',
      name: 'Luxury Fashion Item 2',
      price: 199.99,
      originalPrice: 249.99,
      images: ['/placeholder-product.jpg'],
      description: 'Elegant design with modern aesthetics.',
      specifications: {
        Material: 'Premium Fabric',
        Color: 'White',
        Size: 'One Size',
        Brand: 'YCompany',
      },
      category: 'accessories',
      color: 'white',
      size: ['S', 'M', 'L'],
      discount: 20,
      inStock: true,
      rating: 4.3,
      reviewCount: 85,
      featured: true,
      createdAt: '2024-01-02T00:00:00Z',
      updatedAt: '2024-01-02T00:00:00Z',
    },
    {
      id: '3',
      name: 'Luxury Fashion Item 3',
      price: 149.99,
      images: ['/placeholder-product.jpg'],
      description: 'Comfortable and stylish for everyday wear.',
      specifications: {
        Material: 'Premium Fabric',
        Color: 'Red',
        Size: 'One Size',
        Brand: 'YCompany',
      },
      category: 'shoes',
      color: 'red',
      size: ['7', '8', '9', '10', '11'],
      inStock: true,
      rating: 4.7,
      reviewCount: 200,
      featured: false,
      createdAt: '2024-01-03T00:00:00Z',
      updatedAt: '2024-01-03T00:00:00Z',
    },
  ];
}

export function getMockProduct(id: string): Product | null {
  const products = getMockProducts();
  return products.find((p) => p.id === id) || null;
}

export function getMockOffers(): Offer[] {
  return [
    {
      id: '1',
      title: 'Summer Sale',
      description: 'Get up to 50% off on selected items',
      type: 'percentage',
      value: 50,
      minOrderAmount: 100,
      validFrom: '2024-01-01T00:00:00Z',
      validTo: '2024-12-31T23:59:59Z',
      isActive: true,
      applicableProducts: ['1', '2'],
      applicableCategories: ['clothing'],
    },
    {
      id: '2',
      title: 'Free Shipping',
      description: 'Free shipping on orders over $100',
      type: 'free_shipping',
      value: 0,
      minOrderAmount: 100,
      validFrom: '2024-01-01T00:00:00Z',
      validTo: '2024-12-31T23:59:59Z',
      isActive: true,
    },
  ];
}

