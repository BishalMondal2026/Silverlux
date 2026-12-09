import { Link } from 'react-router-dom';
import { ShoppingBag, Star, Truck, Shield, RefreshCw, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { useProducts } from '@/hooks/useProducts';

const Home = () => {
  const { products } = useProducts();
  
  // Get first 4 products as featured products
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-start justify-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/20 to-background"></div>
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-6xl mx-auto px-4 mt-8">
          <div className="mb-4">
            <Sparkles className="h-16 w-16 mx-auto text-primary mb-4 animate-pulse" />
          </div>
          
          <div className="flex justify-center mb-8">
            <img src="/logo.png" alt="SilverLux Logo" className="h-80" />
          </div>
          
          <p className="text-2xl md:text-3xl mb-6 text-muted-foreground animate-fade-in font-light">
            Exquisite Jewelry & Premium Accessories
          </p>
          
          <p className="text-lg md:text-xl mb-12 text-muted-foreground max-w-3xl mx-auto animate-fade-in leading-relaxed">
            Discover our curated collection of fine jewelry and luxury accessories, 
            crafted with precision and designed for those who appreciate true elegance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25">
              <Link to="/products">Explore Collection</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-primary/20 text-foreground hover:bg-primary/10 hover:text-primary text-lg px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105">
              <Link to="/contact">Visit Our Store</Link>
            </Button>
          </div>
        </div>
        
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-12 border-2 border-primary/50 rounded-full flex justify-center">
            <div className="w-1 h-4 bg-primary/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-20 gold-gradient">Why Choose SilverLux</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass-effect border-border hover:bg-card/50 transition-all duration-500 hover:scale-105 group">
              <CardContent className="p-10 text-center">
                <Shield className="w-16 h-16 mx-auto mb-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-2xl font-semibold mb-6 text-primary">Authentic Quality</h3>
                <p className="text-muted-foreground leading-relaxed">Certified genuine materials with lifetime warranty and authenticity guarantee</p>
              </CardContent>
            </Card>
            <Card className="glass-effect border-border hover:bg-card/50 transition-all duration-500 hover:scale-105 group">
              <CardContent className="p-10 text-center">
                <Truck className="w-16 h-16 mx-auto mb-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-2xl font-semibold mb-6 text-primary">Express Delivery</h3>
                <p className="text-muted-foreground leading-relaxed">Fast and secure shipping across Bangladesh in 24-48 hours</p>
              </CardContent>
            </Card>
            <Card className="glass-effect border-border hover:bg-card/50 transition-all duration-500 hover:scale-105 group">
              <CardContent className="p-10 text-center">
                <RefreshCw className="w-16 h-16 mx-auto mb-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-2xl font-semibold mb-6 text-primary">Easy Returns</h3>
                <p className="text-muted-foreground leading-relaxed">30-day hassle-free return and exchange policy with full support</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold mb-6 gold-gradient">Featured Collection</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Handpicked pieces that showcase our commitment to excellence and timeless beauty
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25">
              <Link to="/products">View Complete Collection</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 text-primary">Stay Connected</h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
              Subscribe to our newsletter for exclusive offers, new arrivals, and jewelry care tips from our experts.
            </p>
            <div className="flex max-w-lg mx-auto bg-card rounded-2xl p-2 border border-border">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 bg-transparent text-foreground placeholder-muted-foreground focus:outline-none"
              />
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
