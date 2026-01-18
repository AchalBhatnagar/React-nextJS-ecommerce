import React from 'react';
import { motion } from 'framer-motion';
import type { Offer, OfferBanner } from '@/types';

// TODO: Implement Offers Plugin System
// This plugin should handle:
// - Dynamic offer display
// - Offer banners and carousels
// - Offer calculations
// - Offer visibility toggles
// - Pluggable offer system architecture

interface OffersPluginProps {
  offers: Offer[];
  banners: OfferBanner[];
  onOfferClick?: (offer: Offer) => void;
  onBannerClick?: (banner: OfferBanner) => void;
}

const OffersPlugin: React.FC<OffersPluginProps> = ({
  offers,
  banners,
  onOfferClick,
  onBannerClick,
}) => {
  // TODO: Implement offer filtering and sorting
  const activeOffers = offers.filter(offer => offer.isActive);
  const activeBanners = banners.filter(banner => banner.isActive);

  // TODO: Implement offer calculation utility
  const calculateOfferValue = (offer: Offer, originalPrice: number): number => {
    switch (offer.type) {
      case 'percentage':
        return originalPrice * (offer.value / 100);
      case 'fixed':
        return Math.min(offer.value, originalPrice);
      case 'free_shipping':
        return 0; // This would be handled separately
      default:
        return 0;
    }
  };

  // TODO: Implement offer banner component
  const OfferBannerComponent: React.FC<{ banner: OfferBanner }> = ({ banner }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative overflow-hidden rounded-lg ${
        banner.position === 'top' ? 'h-32' : 'h-24'
      }`}
    >
      <img
        src={banner.image}
        alt={banner.title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
        <div className="text-center text-white">
          <h3 className="text-xl font-bold mb-2">{banner.title}</h3>
          <p className="text-sm">{banner.description}</p>
          {banner.link && (
            <button
              onClick={() => onBannerClick?.(banner)}
              className="mt-2 px-4 py-2 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors"
            >
              Learn More
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );

  // TODO: Implement offer card component
  const OfferCardComponent: React.FC<{ offer: Offer }> = ({ offer }) => (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-pointer"
      onClick={() => onOfferClick?.(offer)}
    >
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-lg">{offer.title}</h4>
        <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">
          {offer.type === 'percentage' ? `${offer.value}% OFF` : 
           offer.type === 'fixed' ? `$${offer.value} OFF` : 'FREE SHIPPING'}
        </span>
      </div>
      <p className="text-gray-600 text-sm mb-3">{offer.description}</p>
      <div className="text-xs text-gray-500">
        Valid until {new Date(offer.validTo).toLocaleDateString()}
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-6">
      {/* TODO: Implement offer banners */}
      {activeBanners.length > 0 && (
        <div className="space-y-4">
          {activeBanners.map((banner) => (
            <OfferBannerComponent key={banner.id} banner={banner} />
          ))}
        </div>
      )}

      {/* TODO: Implement offers grid */}
      {activeOffers.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-4">Current Offers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeOffers.map((offer) => (
              <OfferCardComponent key={offer.id} offer={offer} />
            ))}
          </div>
        </div>
      )}

      {/* TODO: Implement empty state */}
      {activeOffers.length === 0 && activeBanners.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">No current offers available</p>
        </div>
      )}
    </div>
  );
};

// TODO: Implement plugin configuration
export const offersPluginConfig = {
  id: 'offers',
  name: 'Offers Plugin',
  version: '1.0.0',
  description: 'Dynamic offers and promotions system',
  isActive: true,
  config: {
    showBanners: true,
    showOffers: true,
    maxOffers: 6,
    bannerHeight: 'medium',
  },
};

export default OffersPlugin;
