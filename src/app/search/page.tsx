import { Metadata } from 'next';
import { getMockProducts } from '@lib/mockData';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Search Products - YCompany',
  description: 'Search for luxury fashion products at YCompany.',
  openGraph: {
    title: 'Search Products - YCompany',
    description: 'Search for luxury fashion products',
    type: 'website',
  },
};

type Props = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q || '';
  
  // SSR: Filter products based on search query
  const allProducts = getMockProducts();
  const results = query
    ? allProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* TODO: Implement SearchBar component */}
        <div className="mb-8">
          <form action="/search" method="get">
            <div className="relative">
              <input
                type="text"
                name="q"
                defaultValue={query}
                placeholder="Search for products..."
                className="w-full px-4 py-3 pl-12 pr-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-lg"
              />
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </form>
        </div>

        {/* Search Results Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">
              {query ? `Search results for "${query}"` : 'Search Products'}
            </h1>
            {results.length > 0 && (
              <p className="text-gray-600">
                {results.length} result{results.length !== 1 ? 's' : ''} found
              </p>
            )}
          </div>

          {/* Sort Options */}
          <select className="input-field w-48">
            <option value="relevance">Most Relevant</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">Newest First</option>
            <option value="discount">Best Discounts</option>
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* TODO: Implement SearchFilters component */}
          <aside className="lg:col-span-1">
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

          {/* TODO: Implement SearchResults component */}
          <main className="lg:col-span-3">
            {results.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-6 bg-gray-200 rounded-full flex items-center justify-center">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {query ? 'No results found' : 'Start searching'}
                </h3>
                <p className="text-gray-600 mb-6">
                  {query
                    ? 'Try adjusting your search terms or filters'
                    : 'Enter a search query to find products'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((result) => (
                  <Link
                    key={result.id}
                    href={`/products/${result.id}`}
                    className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <div className="aspect-w-1 aspect-h-1">
                      <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-400">Product Image</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-2">{result.name}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl font-bold text-primary-600">
                          ${result.price}
                        </span>
                        {result.originalPrice && (
                          <span className="text-gray-500 line-through">
                            ${result.originalPrice}
                          </span>
                        )}
                      </div>
                      {result.discount && (
                        <span className="inline-block bg-red-100 text-red-800 text-xs px-2 py-1 rounded">
                          {result.discount}% OFF
                        </span>
                      )}
                      <div className="mt-2 text-sm text-gray-600">
                        <span className="capitalize">{result.category}</span> • {result.color}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

