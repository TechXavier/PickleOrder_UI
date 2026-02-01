import { Link } from 'react-router-dom';
import { ShoppingCart, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product } from '@/types/database';
import { useCart } from '@/contexts/CartContext';
import { useState } from 'react';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [selectedWeight, setSelectedWeight] = useState(
    product.weight_options?.[0] || '250g'
  );

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, selectedWeight);
    toast.success(`${product.name} added to cart!`);
  };

  const getWeightPrice = (weight: string) => {
    const multiplier = weight === '500g' ? 2 : weight === '1kg' ? 4 : 1;
    return product.price * multiplier;
  };

  return (
    <Link 
      to={`/products/${product.id}`}
      className="group block"
    >
      <div className="bg-card rounded-xl overflow-hidden card-hover border border-border/50">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={product.image_url || '/placeholder.svg'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {product.is_featured && (
            <span className="absolute top-3 left-3 px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
              Featured
            </span>
          )}
          {!product.is_available && (
            <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
              <span className="text-background font-semibold">Out of Stock</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          {/* Category & Spice Level */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {product.category?.name || 'Pickle'}
            </span>
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Flame
                  key={i}
                  className={`w-3 h-3 ${
                    i < product.spice_level
                      ? 'text-secondary fill-secondary'
                      : 'text-muted-foreground/30'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Name */}
          <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-sm text-muted-foreground line-clamp-2">
            {product.description}
          </p>

          {/* Weight Options */}
          <div className="flex gap-2">
            {product.weight_options?.map((weight: string) => (
              <button
                key={weight}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSelectedWeight(weight);
                }}
                className={`px-2 py-1 text-xs rounded-md border transition-colors ${
                  selectedWeight === weight
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background text-muted-foreground border-border hover:border-primary'
                }`}
              >
                {weight}
              </button>
            ))}
          </div>

          {/* Price & Add to Cart */}
          <div className="flex items-center justify-between pt-2">
            <div>
              <span className="text-2xl font-bold text-primary">
                ₹{getWeightPrice(selectedWeight).toFixed(0)}
              </span>
              <span className="text-sm text-muted-foreground ml-1">
                /{selectedWeight}
              </span>
            </div>
            <Button
              variant="hero"
              size="sm"
              onClick={handleAddToCart}
              disabled={!product.is_available}
              className="gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              Add
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
}
