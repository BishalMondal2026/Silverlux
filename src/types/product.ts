export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  stock?: number;
  images?: string[];
  specifications?: Record<string, string>;
  productCode: string; // Unique identifier for products
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export interface AdminUser {
  username: string;
  password: string;
}

export interface Order {
  id: number;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    district: string;
  };
  items: CartItem[];
  total: number;
  status: 'pending' | 'delivered';
  date: string;
  paymentMethod: string;
  shippingOption?: string;
  shippingCharge?: number;
  paymentReceived?: boolean;
  paymentReceivedDate?: string;
}
