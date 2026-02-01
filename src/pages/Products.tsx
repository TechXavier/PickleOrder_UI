import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Product, Category } from '@/types/database';

// Sample data
const sampleCategories: Category[] = [
  { id: '1', name: 'Mango Pickles', description: 'Traditional mango pickles', image_url: null, created_at: '' },
  { id: '2', name: 'Lime & Lemon', description: 'Tangy citrus pickles', image_url: null, created_at: '' },
  { id: '3', name: 'Mixed Vegetable', description: 'Assorted vegetable pickles', image_url: null, created_at: '' },
  { id: '4', name: 'Specialty', description: 'Unique regional varieties', image_url: null, created_at: '' },
];

const sampleProducts: Product[] = [
  {
    id: '1', category_id: '1', name: 'Avakaya Mango Pickle', description: 'Authentic Andhra-style mango pickle with mustard and red chili',
    spice_level: 4, ingredients: ['Raw Mango', 'Mustard', 'Red Chili'], price: 249, weight_options: ['250g', '500g', '1kg'],
    image_url: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800', is_available: true, is_featured: true,
    created_at: '', updated_at: '', category: sampleCategories[0],
  },
  {
    id: '2', category_id: '2', name: 'Nimbu Ka Achar', description: 'North Indian lemon pickle with aromatic spices',
    spice_level: 3, ingredients: ['Lemon', 'Turmeric', 'Mustard Seeds'], price: 199, weight_options: ['250g', '500g', '1kg'],
    image_url: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800', is_available: true, is_featured: true,
    created_at: '', updated_at: '', category: sampleCategories[1],
  },
  {
    id: '3', category_id: '1', name: 'Maavina Uppinakayi', description: 'Karnataka-style mango pickle with perfect blend of spices',
    spice_level: 3, ingredients: ['Raw Mango', 'Mustard', 'Jaggery'], price: 279, weight_options: ['250g', '500g', '1kg'],
    image_url: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800', is_available: true, is_featured: false,
    created_at: '', updated_at: '', category: sampleCategories[0],
  },
  {
    id: '4', category_id: '3', name: 'Mixed Vegetable Achar', description: 'A colorful mix of carrots, cauliflower, and green chilies',
    spice_level: 2, ingredients: ['Carrot', 'Cauliflower', 'Green Chili'], price: 229, weight_options: ['250g', '500g', '1kg'],
    image_url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800', is_available: true, is_featured: true,
    created_at: '', updated_at: '', category: sampleCategories[2],
  },
  {
    id: '5', category_id: '4', name: 'Garlic Pickle', description: 'Spicy garlic pickle with a bold, pungent flavor',
    spice_level: 5, ingredients: ['Garlic', 'Red Chili', 'Mustard Oil'], price: 299, weight_options: ['250g', '500g', '1kg'],
    image_url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800', is_available: true, is_featured: false,
    created_at: '', updated_at: '', category: sampleCategories[3],
  },
  {
    id: '6', category_id: '2', name: 'Green Chili Pickle', description: 'Fiery green chili pickle for spice lovers',
    spice_level: 5, ingredients: ['Green Chili', 'Mustard', 'Spices'], price: 179, weight_options: ['250g', '500g', '1kg'],
    image_url: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800', is_available: true, is_featured: false,
    created_at: '', updated_at: '', category: sampleCategories[1],
  },
];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    searchParams.get('category')
  );
  const [selectedSpiceLevel, setSelectedSpiceLevel] = useState<number | null>(null);
  const [priceRange, setPriceRange] = useState<'all' | 'under200' | '200to300' | 'above300'>('all');

  const filteredProducts = useMemo(() => {
    return sampleProducts.filter(product => {
      // Search filter
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !product.description?.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      // Category filter
      if (selectedCategory && product.category_id !== selectedCategory) {
        return false;
      }

      // Spice level filter
      if (selectedSpiceLevel && product.spice_level !== selectedSpiceLevel) {
        return false;
      }

      // Price filter
      if (priceRange === 'under200' && product.price >= 200) return false;
      if (priceRange === '200to300' && (product.price < 200 || product.price > 300)) return false;
      if (priceRange === 'above300' && product.price <= 300) return false;

      return true;
    });
  }, [searchQuery, selectedCategory, selectedSpiceLevel, priceRange]);

  const clearFilters = () => {
    setSelectedCategory(null);
    setSelectedSpiceLevel(null);
    setPriceRange('all');
    setSearchQuery('');
    setSearchParams({});
  };

  const hasActiveFilters = selectedCategory || selectedSpiceLevel || priceRange !== 'all' || searchQuery;

  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
            Our Pickles Collection
          </h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Discover our handcrafted selection of authentic Indian pickles, made with love and tradition.
          </p>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          {/* Search & Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search pickles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {hasActiveFilters && (
                <span className="w-2 h-2 bg-secondary rounded-full" />
              )}
            </Button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="bg-card border border-border rounded-xl p-6 mb-8 animate-slide-up">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-serif text-lg font-semibold">Filter Products</h3>
                {hasActiveFilters && (
                  <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-2">
                    <X className="w-4 h-4" /> Clear All
                  </Button>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Category Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Category</label>
                  <div className="flex flex-wrap gap-2">
                    {sampleCategories.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                        className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                          selectedCategory === cat.id
                            ? 'bg-primary text-primary-foreground border-primary'
                            : 'bg-background text-foreground border-border hover:border-primary'
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Spice Level Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Spice Level</label>
                  <div className="flex flex-wrap gap-2">
                    {[1, 2, 3, 4, 5].map(level => (
                      <button
                        key={level}
                        onClick={() => setSelectedSpiceLevel(selectedSpiceLevel === level ? null : level)}
                        className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                          selectedSpiceLevel === level
                            ? 'bg-secondary text-secondary-foreground border-secondary'
                            : 'bg-background text-foreground border-border hover:border-secondary'
                        }`}
                      >
                        {'🌶️'.repeat(level)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Price Range</label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { key: 'all', label: 'All Prices' },
                      { key: 'under200', label: 'Under ₹200' },
                      { key: '200to300', label: '₹200 - ₹300' },
                      { key: 'above300', label: 'Above ₹300' },
                    ].map(option => (
                      <button
                        key={option.key}
                        onClick={() => setPriceRange(option.key as typeof priceRange)}
                        className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                          priceRange === option.key
                            ? 'bg-accent text-accent-foreground border-accent'
                            : 'bg-background text-foreground border-border hover:border-accent'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Results Count */}
          <p className="text-muted-foreground mb-6">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <div 
                  key={product.id}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground mb-4">No pickles found matching your criteria</p>
              <Button variant="outline" onClick={clearFilters}>Clear Filters</Button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
