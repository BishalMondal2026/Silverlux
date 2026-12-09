import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '@/types/product';

interface ProductsContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: number, product: Partial<Product>) => void;
  removeProduct: (id: number) => void;
  categories: string[];
  addCategory: (category: string) => void;
  removeCategory: (category: string) => void;
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);

// Unsplash image suggestions for different categories
const unsplashSuggestions = {
  rings: [
    'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400',
    'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400',
    'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400'
  ],
  necklaces: [
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
    'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=400',
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400'
  ],
  earrings: [
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400',
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400',
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400'
  ],
  bracelets: [
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400',
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400',
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400'
  ],
  accessories: [
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
    'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=400',
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400'
  ]
};

export const ProductsProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('silverlux-products');
    return saved ? JSON.parse(saved) : [];
  });

  const [categories, setCategories] = useState<string[]>(() => {
    const saved = localStorage.getItem('silverlux-categories');
    return saved ? JSON.parse(saved) : ['rings', 'necklaces', 'earrings', 'bracelets', 'accessories'];
  });

  useEffect(() => {
    localStorage.setItem('silverlux-products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('silverlux-categories', JSON.stringify(categories));
  }, [categories]);

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: Date.now(),
    };
    setProducts(prev => [newProduct, ...prev]);
  };

  const updateProduct = (id: number, updatedData: Partial<Product>) => {
    setProducts(prev => prev.map(product => 
      product.id === id ? { ...product, ...updatedData } : product
    ));
  };

  const removeProduct = (id: number) => {
    setProducts(prev => prev.filter(product => product.id !== id));
  };

  const addCategory = (category: string) => {
    if (!categories.includes(category.toLowerCase())) {
      setCategories(prev => [...prev, category.toLowerCase()]);
    }
  };

  const removeCategory = (category: string) => {
    // Don't allow removal if products exist in this category
    const productsInCategory = products.filter(p => p.category === category);
    if (productsInCategory.length > 0) {
      alert(`Cannot delete category "${category}" because it has ${productsInCategory.length} product(s). Please move or delete those products first.`);
      return;
    }
    setCategories(prev => prev.filter(c => c !== category));
  };

  return (
    <ProductsContext.Provider value={{ 
      products, 
      addProduct, 
      updateProduct, 
      removeProduct, 
      categories, 
      addCategory, 
      removeCategory 
    }}>
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductsContext);
  if (!context) throw new Error('useProducts must be used within a ProductsProvider');
  return context;
};

export { unsplashSuggestions }; 