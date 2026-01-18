import React from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart, Product } from '@/contexts/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-card-gradient">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Quick Add Overlay */}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-all duration-300 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100">
          <Button
            variant="default"
            size="sm"
            onClick={() => addToCart(product)}
            className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
          >
            <Plus className="h-4 w-4 mr-2" />
            <span className="text-xs tracking-[0.1em] uppercase">Add to Bag</span>
          </Button>
        </div>

        {/* Category Tag */}
        <span className="absolute top-4 left-4 px-3 py-1.5 text-[10px] tracking-[0.15em] uppercase bg-background/90 text-foreground">
          {product.category}
        </span>
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-2">
        <h3 className="font-display text-lg text-foreground group-hover:text-primary transition-colors duration-300">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
          {product.description}
        </p>
        <p className="text-sm font-medium text-foreground pt-1">
          £{product.price.toLocaleString()}
        </p>
      </div>
    </div>
  );
};