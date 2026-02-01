import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Minus, Plus, Truck, Shield, RotateCcw } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { SpiceLevelIndicator } from '@/components/products/SpiceLevelIndicator';
import { useCart } from '@/contexts/CartContext';
import { Product, Category } from '@/types/database';
import { toast } from 'sonner';

// Sample data
const sampleCategories: Category[] = [
  { id: '1', name: 'Mango Pickles', description: '', image_url: null, created_at: '' },
];

const sampleProduct: Product = {
  id: '1',
  category_id: '1',
  name: 'Avakaya Mango Pickle',
  description: 'Our signature Avakaya is an authentic Andhra-style mango pickle made with hand-selected raw mangoes, freshly ground mustard, and fiery red chilies. This traditional recipe has been passed down through generations, bringing the bold and tangy flavors of South India to your table. Perfect as a side dish with rice, curd, or as a condiment to spice up any meal.',
  spice_level: 4,
  ingredients: ['Raw Mango', 'Mustard Seeds', 'Red Chili Powder', 'Fenugreek Seeds', 'Salt', 'Sesame Oil', 'Asafoetida', 'Turmeric'],
  price: 249,
  weight_options: ['250g', '500g', '1kg'],
  image_url: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800',
  is_available: true,
  is_featured: true,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  category: sampleCategories[0],
};

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedWeight, setSelectedWeight] = useState('250g');
  const [quantity, setQuantity] = useState(1);

  // In a real app, you'd fetch the product by id
  const product = sampleProduct;

  const getWeightPrice = (weight: string) => {
    const multiplier = weight === '500g' ? 2 : weight === '1kg' ? 4 : 1;
    return product.price * multiplier;
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedWeight);
    toast.success(`${quantity}x ${product.name} (${selectedWeight}) added to cart!`);
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Breadcrumb */}
        <Link 
          to="/products" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
              <img
                src={product.image_url || '/placeholder.svg'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <span className="text-sm font-medium text-secondary uppercase tracking-wider">
                {product.category?.name}
              </span>
              <h1 className="font-serif text-3xl md:text-4xl font-bold mt-2 mb-4">
                {product.name}
              </h1>
              <div className="flex items-center gap-4">
                <SpiceLevelIndicator level={product.spice_level} size="lg" showLabel />
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            {/* Weight Options */}
            <div>
              <label className="text-sm font-semibold mb-3 block">Select Weight</label>
              <div className="flex gap-3">
                {product.weight_options?.map((weight: string) => (
                  <button
                    key={weight}
                    onClick={() => setSelectedWeight(weight)}
                    className={`px-6 py-3 rounded-lg border-2 font-medium transition-all ${
                      selectedWeight === weight
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-background text-foreground border-border hover:border-primary'
                    }`}
                  >
                    {weight}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-primary">
                ₹{getWeightPrice(selectedWeight).toFixed(0)}
              </span>
              <span className="text-muted-foreground">for {selectedWeight}</span>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center border border-border rounded-lg">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="p-3 hover:bg-muted transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="p-3 hover:bg-muted transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <Button 
                variant="hero" 
                size="lg" 
                className="flex-1 gap-2"
                onClick={handleAddToCart}
                disabled={!product.is_available}
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart - ₹{(getWeightPrice(selectedWeight) * quantity).toFixed(0)}
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="text-center">
                <Truck className="w-6 h-6 mx-auto mb-2 text-primary" />
                <p className="text-xs text-muted-foreground">Free Delivery<br />above ₹500</p>
              </div>
              <div className="text-center">
                <Shield className="w-6 h-6 mx-auto mb-2 text-primary" />
                <p className="text-xs text-muted-foreground">Quality<br />Guaranteed</p>
              </div>
              <div className="text-center">
                <RotateCcw className="w-6 h-6 mx-auto mb-2 text-primary" />
                <p className="text-xs text-muted-foreground">Easy<br />Returns</p>
              </div>
            </div>

            {/* Ingredients */}
            <div className="pt-6 border-t border-border">
              <h3 className="font-serif text-lg font-semibold mb-3">Ingredients</h3>
              <div className="flex flex-wrap gap-2">
                {product.ingredients?.map((ingredient) => (
                  <span 
                    key={ingredient}
                    className="px-3 py-1 bg-muted rounded-full text-sm"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
