import { useEffect, useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const OrderSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [orderId, setOrderId] = useState<string | null>(null);

  useEffect(() => {
    // Try to get the last order from localStorage
    const orders = JSON.parse(localStorage.getItem('silverlux-orders') || '[]');
    if (orders.length > 0) {
      setOrderId(orders[0].id.toString());
    }
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center">
        <CheckCircle className="h-24 w-24 text-green-500 mb-8" />
        <h1 className="text-4xl font-bold mb-4 text-green-600">Order Placed Successfully!</h1>
        <p className="text-lg text-muted-foreground mb-6">Thank you for your purchase. Your order has been received and is being processed.</p>
        {orderId && (
          <div className="mb-8 text-xl text-primary font-semibold">
            Order Code: <span className="font-mono">#{orderId}</span>
          </div>
        )}
        <div className="flex gap-4">
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl text-lg">
            <Link to="/products">Continue Shopping</Link>
          </Button>
          <Button asChild variant="outline" className="border-primary/20 text-foreground hover:bg-primary/10 hover:text-primary px-8 py-4 rounded-xl text-lg">
            <Link to="/">Back to Home</Link>
          </Button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default OrderSuccess; 