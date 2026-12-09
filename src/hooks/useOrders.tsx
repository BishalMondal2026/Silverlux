import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Order } from '@/types/product';

interface OrdersContextType {
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'date' | 'status'>) => void;
  updateOrderStatus: (orderId: number, status: 'pending' | 'delivered') => void;
  markPaymentReceived: (orderId: number) => void;
  removeOrder: (orderId: number) => void;
  getTotalRevenue: () => number;
  getReceivedRevenue: () => number;
}

const OrdersContext = createContext<OrdersContextType | undefined>(undefined);

export const OrdersProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('silverlux-orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('silverlux-orders', JSON.stringify(orders));
  }, [orders]);

  const addOrder = (orderData: Omit<Order, 'id' | 'date' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now(),
      date: new Date().toISOString().slice(0, 10),
      status: 'pending',
      paymentReceived: false,
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrderStatus = (orderId: number, status: 'pending' | 'delivered') => {
    setOrders(prev => prev.map(order => order.id === orderId ? { ...order, status } : order));
  };

  const markPaymentReceived = (orderId: number) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId 
        ? { 
            ...order, 
            paymentReceived: true, 
            paymentReceivedDate: new Date().toISOString().slice(0, 10) 
          } 
        : order
    ));
  };

  const removeOrder = (orderId: number) => {
    setOrders(prev => prev.filter(order => order.id !== orderId));
  };

  const getTotalRevenue = () => {
    return orders.reduce((sum, order) => sum + order.total, 0);
  };

  const getReceivedRevenue = () => {
    return orders
      .filter(order => order.paymentReceived)
      .reduce((sum, order) => sum + order.total, 0);
  };

  return (
    <OrdersContext.Provider value={{ 
      orders, 
      addOrder, 
      updateOrderStatus, 
      markPaymentReceived, 
      removeOrder, 
      getTotalRevenue, 
      getReceivedRevenue 
    }}>
      {children}
    </OrdersContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrdersContext);
  if (!context) throw new Error('useOrders must be used within an OrdersProvider');
  return context;
}; 