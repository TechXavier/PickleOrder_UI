import { Layout } from '@/components/layout/Layout';
import { ChefHat, Leaf, Heart, Award, Users, MapPin } from 'lucide-react';

const values = [
  {
    icon: ChefHat,
    title: 'Traditional Recipes',
    description: 'Every pickle is crafted using recipes passed down through generations, preserving the authentic taste of India.',
  },
  {
    icon: Leaf,
    title: '100% Natural',
    description: 'We use only fresh, locally-sourced ingredients with no artificial preservatives or additives.',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'Each jar is handcrafted with care, ensuring the perfect balance of flavors in every bite.',
  },
  {
    icon: Award,
    title: 'Quality Assured',
    description: 'Rigorous quality checks ensure that only the best pickles reach your table.',
  },
];

const team = [
  { name: 'Lakshmi Devi', role: 'Founder & Head Chef', image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400' },
  { name: 'Ravi Kumar', role: 'Operations Head', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400' },
  { name: 'Priya Sharma', role: 'Quality Manager', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400' },
];

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient pattern-overlay py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
            Our Story
          </h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
            A journey from grandmother's kitchen to your dining table, 
            preserving the authentic flavors of India.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800"
                alt="Traditional pickle making"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl font-bold">
                From Our Kitchen to <span className="text-gradient">Yours</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Pickle Palace was born from a simple idea: to share the authentic taste of 
                homemade Indian pickles with the world. What started in our grandmother's 
                kitchen in Hyderabad has now grown into a beloved brand serving pickle 
                lovers across India.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We believe that the best pickles are made with love, patience, and the 
                finest ingredients. That's why we source our raw mangoes from local farmers, 
                grind our own spices, and follow traditional fermentation methods that have 
                been perfected over generations.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every jar of Pickle Palace is a testament to our commitment to quality 
                and tradition. We don't just make pickles; we create memories that remind 
                you of home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12">
            What We Stand For
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={value.title}
                className="bg-card rounded-xl p-6 border border-border text-center animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-24 warm-gradient pattern-overlay">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-bold text-secondary-foreground mb-2">50+</p>
              <p className="text-secondary-foreground/80">Pickle Varieties</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold text-secondary-foreground mb-2">10K+</p>
              <p className="text-secondary-foreground/80">Happy Customers</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold text-secondary-foreground mb-2">15+</p>
              <p className="text-secondary-foreground/80">Years Experience</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold text-secondary-foreground mb-2">500+</p>
              <p className="text-secondary-foreground/80">Cities Delivered</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-4">
            Meet Our Team
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
            The passionate people behind every jar of Pickle Palace
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <div 
                key={member.name}
                className="text-center animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-primary/20"
                />
                <h3 className="font-serif text-lg font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4 text-center">
          <MapPin className="w-12 h-12 mx-auto text-primary mb-4" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Visit Us</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-2">
            123 Spice Market Road, Begumpet<br />
            Hyderabad, Telangana 500016
          </p>
          <p className="text-muted-foreground">
            Open: Monday - Saturday, 9:00 AM - 6:00 PM
          </p>
        </div>
      </section>
    </Layout>
  );
}
