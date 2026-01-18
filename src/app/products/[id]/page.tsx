import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getMockProduct, getMockProducts } from '@lib/mockData';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  const products = getMockProducts();
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getMockProduct(id);

  if (!product) {
    return {
      title: 'Product Not Found - YCompany',
    };
  }

  return {
    title: `${product.name} - YCompany`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      type: 'product',
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = getMockProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* TODO: Implement ProductImageGallery component */}
          <div className="space-y-4">
            <div className="aspect-w-1 aspect-h-1">
              <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-gray-400">Product Image</span>
              </div>
            </div>
            
            {/* Image Thumbnails */}
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((_, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-20 h-20 rounded-lg bg-gray-200 flex items-center justify-center"
                >
                  <span className="text-xs text-gray-400">Img {index + 1}</span>
                </div>
              ))}
            </div>
          </div>

          {/* TODO: Implement ProductInfo component */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-primary-600">
                    ${product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xl text-gray-500 line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
                {product.discount && (
                  <span className="bg-red-100 text-red-800 text-sm px-3 py-1 rounded-full">
                    {product.discount}% OFF
                  </span>
                )}
              </div>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`${
                        i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  ({product.reviewCount} reviews)
                </span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Description</h3>
              <p className="text-gray-600">{product.description}</p>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Size</h3>
              <div className="flex gap-2">
                {product.size.map((size) => (
                  <button
                    key={size}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:border-gray-400"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selection */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Quantity</h3>
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center">
                  -
                </button>
                <span className="px-4 py-2 border border-gray-300 rounded-lg min-w-[60px] text-center">
                  1
                </span>
                <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center">
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <div className="space-y-4">
              <button
                disabled={!product.inStock}
                className="w-full btn-primary text-lg py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {!product.inStock ? 'Out of Stock' : 'Add to Cart'}
              </button>
              
              <button className="w-full btn-secondary text-lg py-3">
                Add to Wishlist
              </button>
            </div>

            {/* Stock Status */}
            <div className="text-sm">
              {product.inStock ? (
                <span className="text-green-600">✓ In Stock</span>
              ) : (
                <span className="text-red-600">✗ Out of Stock</span>
              )}
            </div>
          </div>
        </div>

        {/* TODO: Implement ProductSpecifications component */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Specifications</h2>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key}>
                  <dt className="font-semibold text-gray-900">{key}</dt>
                  <dd className="text-gray-600">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* TODO: Implement ProductReviews component */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <p className="text-gray-600">Reviews will be implemented here</p>
          </div>
        </div>

        {/* TODO: Implement RelatedProducts component */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <p className="text-gray-600">Related products will be implemented here</p>
          </div>
        </div>
      </div>
    </div>
  );
}

