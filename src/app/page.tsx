import { Metadata } from 'next';
import Link from 'next/link';
import { getMockProducts, getMockOffers } from '@lib/mockData';

export const metadata: Metadata = {
  title: 'Home - YCompany Luxury Fashion',
  description: 'Discover luxury fashion at YCompany. Experience the finest in luxury fashion with premium quality materials and elegant designs.',
  openGraph: {
    title: 'YCompany - Luxury Fashion',
    description: 'Discover luxury fashion at YCompany',
    type: 'website',
  },
};

export default async function HomePage() {
  // SSR: Fetch mock data on server
  const featuredProducts = getMockProducts().filter((p) => p.featured);
  const latestOffers = getMockOffers();

  return (
    <div className="min-h-screen">
      {/* TODO: Implement HeroSection component */}
      <section className="relative h-96 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Discover Luxury Fashion
            </h1>
            <p className="text-xl mb-8">
              Experience the finest in luxury fashion with YCompany
            </p>
            <Link href="/products" className="btn-primary text-lg px-8 py-3 inline-block">
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* TODO: Implement FeaturedProducts component */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProducts.length === 0 ? (
              <div className="col-span-full text-center text-gray-500">
                No featured products available
              </div>
            ) : (
              featuredProducts.map((product) => (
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
        </div>
      </section>

      {/* TODO: Implement LatestOffers component */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Latest Offers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestOffers.length === 0 ? (
              <div className="col-span-full text-center text-gray-500">
                No offers available
              </div>
            ) : (
              latestOffers.map((offer) => (
                <div key={offer.id} className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-xl font-bold mb-2">{offer.title}</h3>
                  <p className="text-gray-600 mb-4">{offer.description}</p>
                  <div className="text-sm text-gray-500">
                    {offer.type === 'percentage' && `Save ${offer.value}%`}
                    {offer.type === 'free_shipping' && 'Free Shipping'}
                    {offer.minOrderAmount && ` on orders over $${offer.minOrderAmount}`}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* TODO: Implement CompanyInfo component */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-8">About YCompany</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              YCompany is a luxury fashion brand dedicated to providing the finest 
              in contemporary fashion. Our commitment to quality, style, and 
              customer satisfaction has made us a leader in the luxury fashion industry.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

