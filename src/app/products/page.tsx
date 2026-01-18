import { Metadata } from 'next';
import Link from 'next/link';
import { getMockProducts } from '@lib/mockData';

export const metadata: Metadata = {
  title: 'Products - YCompany Luxury Fashion',
  description: 'Browse our collection of luxury fashion products. Find the perfect items to elevate your style.',
  openGraph: {
    title: 'Products - YCompany',
    description: 'Browse our collection of luxury fashion products',
    type: 'website',
  },
};

export default async function ProductListPage() {
  // SSR: Fetch mock products on server
  const products = getMockProducts();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* TODO: Implement ProductFilters component */}
          <aside className="lg:w-1/4">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">Filters</h3>
              
              {/* Category Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select className="input-field">
                  <option value="">All Categories</option>
                  <option value="clothing">Clothing</option>
                  <option value="accessories">Accessories</option>
                  <option value="shoes">Shoes</option>
                </select>
              </div>

              {/* Color Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Color
                </label>
                <select className="input-field">
                  <option value="">All Colors</option>
                  <option value="black">Black</option>
                  <option value="white">White</option>
                  <option value="red">Red</option>
                  <option value="blue">Blue</option>
                </select>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price Range
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    className="input-field flex-1"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    className="input-field flex-1"
                  />
                </div>
              </div>

              {/* Discount Filter */}
              <div className="mb-6">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-sm text-gray-700">On Sale</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <main className="lg:w-3/4">
            {/* TODO: Implement ProductSort component */}
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold">Products</h1>
              <select className="input-field w-48">
                <option value="name">Sort by Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest First</option>
                <option value="discount">Best Discounts</option>
              </select>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <p className="text-gray-500 text-lg">No products found</p>
                </div>
              ) : (
                products.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <div className="aspect-w-1 aspect-h-1">
                      <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-400">Product Image</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl font-bold text-primary-600">
                          ${product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-gray-500 line-through">
                            ${product.originalPrice}
                          </span>
                        )}
                      </div>
                      {product.discount && (
                        <span className="inline-block bg-red-100 text-red-800 text-xs px-2 py-1 rounded">
                          {product.discount}% OFF
                        </span>
                      )}
                    </div>
                  </Link>
                ))
              )}
            </div>

            {/* TODO: Implement Pagination component */}
            <div className="flex justify-center mt-8">
              <div className="flex gap-2">
                <button className="btn-secondary disabled:opacity-50" disabled>
                  Previous
                </button>
                <span className="px-4 py-2 text-gray-700">Page 1</span>
                <button className="btn-secondary">Next</button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

