import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCart } from '@/hooks/useCart';

const Cart = () => {
  const { items, updateQuantity, removeFromCart, getTotalPrice } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = async () => {
    setIsProcessing(true);
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      window.location.href = '/checkout';
    }, 1000);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <div className="container mx-auto px-4 py-24">
          <div className="text-center">
            <ShoppingBag className="h-32 w-32 mx-auto text-muted-foreground/30 mb-8" />
            <h2 className="text-4xl font-bold text-primary mb-6">Your cart is empty</h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-md mx-auto">
              Discover our beautiful collection of luxury jewelry and accessories
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl">
              <Link to="/products">Start Shopping</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <div className="container mx-auto px-4 py-8 md:py-12">
        <h1 className="text-3xl md:text-5xl font-bold gold-gradient mb-8 md:mb-12">Shopping Cart</h1>
        
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4 md:space-y-6">
            {items.map(item => (
              <Card key={item.id} className="glass-effect border-border hover:bg-card/50 transition-all duration-300">
                <CardContent className="p-4 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-6">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-xl mx-auto md:mx-0"
                    />
                    
                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-lg md:text-xl font-semibold text-foreground mb-2">{item.name}</h3>
                      <p className="text-sm md:text-base text-muted-foreground mb-2 line-clamp-2">{item.description}</p>
                      <p className="text-xs md:text-sm text-muted-foreground mb-2">Code: {item.productCode}</p>
                      <p className="text-base md:text-lg font-bold text-primary">৳{item.price.toLocaleString()}</p>
                    </div>
                    
                    <div className="flex items-center justify-center space-x-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="border-border hover:bg-muted hover:border-primary/20"
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      
                      <span className="w-12 md:w-16 text-center text-lg md:text-xl font-semibold text-foreground">{item.quantity}</span>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="border-border hover:bg-muted hover:border-primary/20"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <div className="text-center md:text-right">
                      <p className="text-xl md:text-2xl font-bold text-primary mb-2 md:mb-4">
                        ৳{(item.price * item.quantity).toLocaleString()}
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFromCart(item.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="glass-effect border-border lg:sticky lg:top-24">
              <CardContent className="p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-semibold text-primary mb-6 md:mb-8">Order Summary</h3>
                
                <div className="space-y-4 md:space-y-6 mb-6 md:mb-8">
                  <div className="flex justify-between text-base md:text-lg text-muted-foreground">
                    <span>Subtotal ({items.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                    <span>৳{getTotalPrice().toLocaleString()}</span>
                  </div>
                  
                  <div className="border-t border-border pt-4 md:pt-6">
                    <div className="flex justify-between text-xl md:text-2xl font-bold text-primary">
                      <span>Total</span>
                      <span>৳{getTotalPrice().toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                
                <Button
                  onClick={handleCheckout}
                  disabled={isProcessing}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mb-3 md:mb-4 py-3 md:py-4 text-base md:text-lg rounded-xl"
                  size="lg"
                >
                  {isProcessing ? 'Processing...' : 'Proceed to Checkout'}
                </Button>
                
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-border hover:bg-muted py-3 md:py-4 text-base md:text-lg rounded-xl"
                >
                  <Link to="/products">Continue Shopping</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Cart;
