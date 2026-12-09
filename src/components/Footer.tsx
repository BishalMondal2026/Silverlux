import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="glass-effect border-t border-border/20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold gold-gradient mb-6">SilverLux</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
              Premium jewelry and accessories crafted with excellence and designed for elegance. 
              Creating timeless pieces for life's most precious moments since 2000.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-lg">Facebook</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-lg">Instagram</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-lg">Twitter</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold text-primary mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/products" className="text-muted-foreground hover:text-primary transition-colors">All Products</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Size Guide</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-xl font-semibold text-primary mb-6">Customer Service</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Shipping Info</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Returns</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Warranty</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Care Instructions</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/20 mt-12 pt-8 text-center">
          <p className="text-muted-foreground">&copy; 2025 SilverLux. All rights reserved.</p>
          <p className="text-muted-foreground text-sm mt-2">
            Developed with ❤️ by{' '}
            <a 
              href="https://bishalmondal.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Bishal Mondal
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
