import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, Leaf, Star, ChefHat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/products/ProductCard';
import { CategoryCard } from '@/components/categories/CategoryCard';
import { Product, Category } from '@/types/database';

// Sample data for demonstration
const sampleCategories: Category[] = [
  {
    id: '1',
    name: 'Mango Pickles',
    description: 'Traditional mango pickles made with raw mangoes and authentic spices',
    image_url: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Lime & Lemon',
    description: 'Tangy and zesty pickles perfect for every meal',
    image_url: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Mixed Vegetable',
    description: 'A medley of vegetables pickled to perfection',
    image_url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800',
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Specialty Pickles',
    description: 'Unique and regional pickle varieties',
    image_url: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800',
    created_at: new Date().toISOString(),
  },
];

const sampleProducts: Product[] = [
  {
    id: '1',
    category_id: '1',
    name: 'Avakaya Mango Pickle',
    description: 'Authentic Andhra-style mango pickle with mustard and red chili',
    spice_level: 4,
    ingredients: ['Raw Mango', 'Mustard', 'Red Chili', 'Fenugreek', 'Salt', 'Sesame Oil'],
    price: 249,
    weight_options: ['250g', '500g', '1kg'],
    image_url: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800',
    is_available: true,
    is_featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    category: sampleCategories[0],
  },
  {
    id: '2',
    category_id: '2',
    name: 'Nimbu Ka Achar',
    description: 'North Indian lemon pickle with aromatic spices',
    spice_level: 3,
    ingredients: ['Lemon', 'Turmeric', 'Mustard Seeds', 'Fennel', 'Salt'],
    price: 199,
    weight_options: ['250g', '500g', '1kg'],
    image_url: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800',
    is_available: true,
    is_featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    category: sampleCategories[1],
  },
  {
    id: '3',
    category_id: '1',
    name: 'Maavina Uppinakayi',
    description: 'Karnataka-style mango pickle with a perfect blend of spices',
    spice_level: 3,
    ingredients: ['Raw Mango', 'Mustard', 'Chili', 'Jaggery', 'Asafoetida'],
    price: 279,
    weight_options: ['250g', '500g', '1kg'],
    image_url: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800',
    is_available: true,
    is_featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    category: sampleCategories[0],
  },
  {
    id: '4',
    category_id: '3',
    name: 'Mixed Vegetable Achar',
    description: 'A colorful mix of carrots, cauliflower, and green chilies',
    spice_level: 2,
    ingredients: ['Carrot', 'Cauliflower', 'Green Chili', 'Mustard Oil', 'Spices'],
    price: 229,
    weight_options: ['250g', '500g', '1kg'],
    image_url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800',
    is_available: true,
    is_featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    category: sampleCategories[2],
  },
];

const features = [
  {
    icon: ChefHat,
    title: 'Traditional Recipes',
    description: 'Handcrafted using age-old family recipes passed down through generations',
  },
  {
    icon: Leaf,
    title: '100% Natural',
    description: 'No preservatives, no artificial colors - just pure, authentic flavors',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Fresh pickles delivered to your doorstep within 3-5 business days',
  },
  {
    icon: Shield,
    title: 'Quality Assured',
    description: 'Every batch is tested for quality and hygiene standards',
  },
];

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai',
    rating: 5,
    text: 'The Avakaya pickle reminds me of my grandmother\'s cooking. Absolutely authentic!',
  },
  {
    name: 'Rajesh Kumar',
    location: 'Delhi',
    rating: 5,
    text: 'Best online pickle store! The quality and taste are unmatched.',
  },
  {
    name: 'Lakshmi Iyer',
    location: 'Chennai',
    rating: 5,
    text: 'Finally found pickles that taste like home. Will definitely order again!',
  },
];

export default function Index() {
  const featuredProducts = sampleProducts.filter(p => p.is_featured);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-gradient pattern-overlay relative overflow-hidden">
        <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <span className="inline-block px-4 py-2 bg-accent/20 text-accent-foreground rounded-full text-sm font-medium">
                🌶️ Authentic Indian Pickles
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight">
                Taste the <span className="text-accent">Tradition</span> in Every Bite
              </h1>
              <p className="text-lg text-primary-foreground/80 max-w-xl">
                Handcrafted pickles made with love, using generations-old recipes and the finest ingredients. 
                Experience the authentic flavors of India.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products">
                  <Button variant="hero" size="xl" className="gap-2">
                    Shop Now <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button variant="outline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                    Our Story
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative animate-fade-in delay-200">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800"
                  alt="Delicious Indian Pickles"
                  className="rounded-2xl shadow-2xl w-full max-w-lg mx-auto animate-float"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-accent/30 rounded-full blur-3xl" />
              <div className="absolute -top-4 -left-4 w-48 h-48 bg-secondary/30 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <div 
                key={feature.title} 
                className="text-center space-y-3 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 mx-auto rounded-xl bg-primary/10 flex items-center justify-center">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Explore Our <span className="text-gradient">Categories</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From tangy mango pickles to fiery mixed vegetable varieties, discover the perfect pickle for every palate.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {sampleCategories.map((category, index) => (
              <div 
                key={category.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CategoryCard category={category} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 md:py-24 cream-gradient">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-2">
                Featured Pickles
              </h2>
              <p className="text-muted-foreground">
                Our most loved pickles, handpicked for you
              </p>
            </div>
            <Link to="/products">
              <Button variant="outline" className="gap-2">
                View All <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <div 
                key={product.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              What Our Customers Say
            </h2>
            <p className="text-muted-foreground">
              Join thousands of happy pickle lovers across India
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.name}
                className="bg-card rounded-xl p-6 border border-border shadow-sm animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-accent fill-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 warm-gradient pattern-overlay">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-secondary-foreground mb-4">
            Ready to Spice Up Your Meals?
          </h2>
          <p className="text-secondary-foreground/80 max-w-xl mx-auto mb-8">
            Order now and get free delivery on orders above ₹500. 
            Fresh pickles, authentic taste, delivered to your doorstep.
          </p>
          <Link to="/products">
            <Button size="xl" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
              Start Shopping <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
