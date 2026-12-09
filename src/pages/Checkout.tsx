import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Smartphone, Truck, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCart } from '@/hooks/useCart';
import { useOrders } from '@/hooks/useOrders';

interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  district: string;
  paymentMethod: string;
  shippingOption: string;
}

const Checkout = () => {
  const navigate = useNavigate();
  const { items, getTotalPrice, clearCart } = useCart();
  const { addOrder } = useOrders();
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState<CheckoutForm>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    district: '',
    paymentMethod: '',
    shippingOption: ''
  });

  const handleInputChange = (field: keyof CheckoutForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getShippingCharge = () => {
    switch (formData.shippingOption) {
      case 'inside-dhaka':
        return 70;
      case 'outside-dhaka':
        return 120;
      default:
        return 0;
    }
  };

  const getTotalWithShipping = () => {
    return getTotalPrice() + getShippingCharge();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Save order to admin orders
    addOrder({
      customer: {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        district: formData.district,
      },
      items,
      total: getTotalWithShipping(),
      paymentMethod: formData.paymentMethod,
      shippingOption: formData.shippingOption,
      shippingCharge: getShippingCharge(),
    });

    setTimeout(() => {
      clearCart();
      setIsProcessing(false);
      navigate('/order-success');
    }, 2000);
  };

  const paymentMethods = [
    { id: 'bkash', name: 'bKash', icon: Smartphone },
    { id: 'nagad', name: 'Nagad', icon: Smartphone },
    { id: 'cod', name: 'Cash on Delivery', icon: Truck }
  ];

  const shippingOptions = [
    { id: 'inside-dhaka', name: 'Inside Dhaka', price: 70, description: 'Delivery within Dhaka city' },
    { id: 'outside-dhaka', name: 'Outside Dhaka', price: 120, description: 'Delivery outside Dhaka city' }
  ];

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-foreground mb-8">Checkout</h1>
        
        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
          {/* Customer Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Information */}
            <Card className="glass-effect border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName" className="text-foreground">Full Name *</Label>
                    <Input
                      id="fullName"
                      required
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      className="bg-background/50 border-border"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-foreground">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="bg-background/50 border-border"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="phone" className="text-foreground">Phone Number *</Label>
                  <Input
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="bg-background/50 border-border"
                    placeholder="+880 1XXXXXXXXX"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Delivery Address */}
            <Card className="glass-effect border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Delivery Address</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="address" className="text-foreground">Full Address *</Label>
                  <Input
                    id="address"
                    required
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    className="bg-background/50 border-border"
                    placeholder="House/Building, Road, Area"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city" className="text-foreground">City *</Label>
                    <Input
                      id="city"
                      required
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      className="bg-background/50 border-border"
                    />
                  </div>
                  <div>
                    <Label htmlFor="district" className="text-foreground">District *</Label>
                    <Input
                      id="district"
                      required
                      value={formData.district}
                      onChange={(e) => handleInputChange('district', e.target.value)}
                      className="bg-background/50 border-border"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Shipping Options */}
            <Card className="glass-effect border-border">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Shipping Options
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {shippingOptions.map(option => (
                    <label
                      key={option.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg cursor-pointer hover:bg-muted transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <input
                          type="radio"
                          name="shippingOption"
                          value={option.id}
                          checked={formData.shippingOption === option.id}
                          onChange={(e) => handleInputChange('shippingOption', e.target.value)}
                          className="text-primary"
                          required
                        />
                        <div>
                          <span className="text-foreground font-medium">{option.name}</span>
                          <p className="text-xs text-muted-foreground">{option.description}</p>
                        </div>
                      </div>
                      <span className="text-foreground font-semibold">৳{option.price}</span>
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="glass-effect border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {paymentMethods.map(method => (
                    <label
                      key={method.id}
                      className="flex items-center space-x-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-muted transition-colors"
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={formData.paymentMethod === method.id}
                        onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                        className="text-primary"
                        required
                      />
                      <method.icon className="h-5 w-5 text-muted-foreground" />
                      <span className="text-foreground">{method.name}</span>
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="glass-effect border-border lg:sticky lg:top-24">
              <CardHeader>
                <CardTitle className="text-foreground">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Order Items */}
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {items.map(item => (
                    <div key={item.id} className="flex items-center space-x-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{item.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-medium text-foreground">
                        ৳{(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>৳{getTotalPrice().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span>
                      {formData.shippingOption ? `৳${getShippingCharge()}` : 'Select option'}
                    </span>
                  </div>
                  <div className="flex justify-between text-lg font-semibold text-foreground border-t border-border pt-2">
                    <span>Total</span>
                    <span>৳{getTotalWithShipping().toLocaleString()}</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isProcessing || !formData.shippingOption}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
                  size="lg"
                >
                  {isProcessing ? 'Processing Order...' : 'Place Order'}
                </Button>
              </CardContent>
            </Card>
          </div>
        </form>
      </div>
      
      <Footer />
    </div>
  );
};

export default Checkout;
