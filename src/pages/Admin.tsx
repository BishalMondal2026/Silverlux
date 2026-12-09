import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Package, Users, ShoppingCart, BarChart3, LogOut, Upload, Link as LinkIcon, Info, X, Save, Tag, FolderPlus, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/hooks/useAuth';
import { useProducts } from '@/hooks/useProducts';
import { useOrders } from '@/hooks/useOrders';
import { Product } from '@/types/product';
import { unsplashSuggestions } from '@/hooks/useProducts';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const AdminLogin = ({ onLogin }: { onLogin: (username: string, password: string) => boolean }) => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = onLogin(credentials.username, credentials.password);
    if (!success) {
      setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <Card className="w-full max-w-md glass-effect border-border/20">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl gold-gradient">SilverLux Admin</CardTitle>
          <p className="text-muted-foreground">Secure Administrator Access</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                required
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                className="bg-background/50 border-border/20"
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                className="bg-background/50 border-border/20"
              />
            </div>
            {error && <p className="text-destructive text-sm">{error}</p>}
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
              Sign In
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

const Admin = () => {
  const navigate = useNavigate();
  const { isAuthenticated, login, logout } = useAuth();
  const { products, addProduct, updateProduct, removeProduct, categories, addCategory, removeCategory } = useProducts();
  const { orders, updateOrderStatus, markPaymentReceived, getTotalRevenue, getReceivedRevenue, removeOrder } = useOrders();
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [imageType, setImageType] = useState<'link' | 'upload'>('link');
  const [newCategory, setNewCategory] = useState('');

  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    stock: '',
    image: '',
    productCode: ''
  });

  // Generate customer list from orders
  const customerList = orders.reduce((acc, order) => {
    const existingCustomer = acc.find(c => c.phone === order.customer.phone);
    if (existingCustomer) {
      existingCustomer.orders += 1;
      existingCustomer.totalSpent += order.total;
      if (new Date(order.date) > new Date(existingCustomer.lastOrderDate)) {
        existingCustomer.lastOrderDate = order.date;
      }
    } else {
      acc.push({
        id: order.id,
        name: order.customer.fullName,
        email: order.customer.email,
        phone: order.customer.phone,
        address: `${order.customer.address}, ${order.customer.city}, ${order.customer.district}`,
        orders: 1,
        totalSpent: order.total,
        lastOrderDate: order.date
      });
    }
    return acc;
  }, [] as Array<{
    id: number;
    name: string;
    email: string;
    phone: string;
    address: string;
    orders: number;
    totalSpent: number;
    lastOrderDate: string;
  }>);

  if (!isAuthenticated) {
    return <AdminLogin onLogin={login} />;
  }

  const generateProductCode = (category: string) => {
    const categoryCode = category.toUpperCase().substring(0, 3);
    const timestamp = Date.now().toString().slice(-6);
    return `${categoryCode}-${timestamp}`;
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    
    const productCode = newProduct.productCode || generateProductCode(newProduct.category);
    
    addProduct({
      name: newProduct.name,
      price: Number(newProduct.price),
      description: newProduct.description,
      category: newProduct.category,
      stock: Number(newProduct.stock),
      image: newProduct.image,
      productCode
    });
    
    // Reset form
    setNewProduct({
      name: '',
      price: '',
      description: '',
      category: '',
      stock: '',
      image: '',
      productCode: ''
    });
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setNewProduct({
      name: product.name,
      price: product.price.toString(),
      description: product.description,
      category: product.category,
      stock: product.stock?.toString() || '',
      image: product.image,
      productCode: product.productCode
    });
  };

  const handleUpdateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const updatedProduct = {
      name: newProduct.name,
      price: Number(newProduct.price),
      description: newProduct.description,
      category: newProduct.category,
      stock: Number(newProduct.stock),
      image: newProduct.image,
      productCode: newProduct.productCode
    };

    updateProduct(editingProduct.id, updatedProduct);
    
    // Reset form
    setEditingProduct(null);
    setNewProduct({
      name: '',
      price: '',
      description: '',
      category: '',
      stock: '',
      image: '',
      productCode: ''
    });
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
    setNewProduct({
      name: '',
      price: '',
      description: '',
      category: '',
      stock: '',
      image: '',
      productCode: ''
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setNewProduct({ ...newProduct, image: e.target?.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteProduct = (id: number) => {
    removeProduct(id);
  };

  const handleCategoryChange = (category: string) => {
    setNewProduct({ ...newProduct, category });
    // Auto-suggest an image for the selected category
    if (category && unsplashSuggestions[category as keyof typeof unsplashSuggestions]) {
      const suggestions = unsplashSuggestions[category as keyof typeof unsplashSuggestions];
      setNewProduct({ ...newProduct, category, image: suggestions[0] });
    }
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCategory.trim()) {
      addCategory(newCategory.trim());
      setNewCategory('');
    }
  };

  const handleDeleteCategory = (category: string) => {
    removeCategory(category);
  };

  const handleMarkPaymentReceived = (orderId: number) => {
    markPaymentReceived(orderId);
  };

  const handleRemoveOrder = (orderId: number) => {
    removeOrder(orderId);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="glass-effect border-b border-border/20 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold gold-gradient">SilverLux Admin Dashboard</h1>
          <Button onClick={logout} variant="outline" className="border-border/20">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>
      
      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-5 gap-6 mb-8">
          <Card className="glass-effect border-border/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground">Total Products</p>
                  <p className="text-2xl font-bold text-primary">{products.length}</p>
                </div>
                <Package className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-effect border-border/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground">Total Orders</p>
                  <p className="text-2xl font-bold text-primary">{orders.length}</p>
                </div>
                <ShoppingCart className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-effect border-border/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground">Customers</p>
                  <p className="text-2xl font-bold text-primary">{customerList.length}</p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-effect border-border/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl font-bold text-primary">৳{getTotalRevenue().toLocaleString()}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect border-border/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground">Received Revenue</p>
                  <p className="text-2xl font-bold text-green-500">৳{getReceivedRevenue().toLocaleString()}</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Admin Tabs */}
        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="bg-card/50 border border-border/20">
            <TabsTrigger value="products" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Products</TabsTrigger>
            <TabsTrigger value="orders" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Orders</TabsTrigger>
            <TabsTrigger value="customers" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Customers</TabsTrigger>
            <TabsTrigger value="categories" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Categories</TabsTrigger>
          </TabsList>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6">
            {/* Add/Edit Product Form */}
            <Card className="glass-effect border-border/20">
              <CardHeader>
                <CardTitle className="text-primary flex items-center justify-between">
                  <div className="flex items-center">
                    {editingProduct ? <Edit className="h-5 w-5 mr-2" /> : <Plus className="h-5 w-5 mr-2" />}
                    {editingProduct ? 'Edit Product' : 'Add New Product'}
                  </div>
                  {editingProduct && (
                    <Button variant="ghost" size="sm" onClick={handleCancelEdit}>
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="productName">Product Name</Label>
                      <Input
                        id="productName"
                        required
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                        className="bg-background/50 border-border/20"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="productCode">Product Code</Label>
                      <Input
                        id="productCode"
                        value={newProduct.productCode}
                        onChange={(e) => setNewProduct({...newProduct, productCode: e.target.value})}
                        className="bg-background/50 border-border/20"
                        placeholder="Auto-generated if empty"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="productPrice">Price (৳)</Label>
                      <Input
                        id="productPrice"
                        type="number"
                        required
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                        className="bg-background/50 border-border/20"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="productStock">Stock Quantity</Label>
                      <Input
                        id="productStock"
                        type="number"
                        required
                        value={newProduct.stock}
                        onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                        className="bg-background/50 border-border/20"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="productCategory">Category</Label>
                      <Select value={newProduct.category} onValueChange={handleCategoryChange}>
                        <SelectTrigger className="bg-background/50 border-border/20">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent className="bg-card border-border/20">
                          {categories.map(category => (
                            <SelectItem key={category} value={category}>
                              {category.charAt(0).toUpperCase() + category.slice(1)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label>Image Type</Label>
                      <div className="flex space-x-4 mt-2">
                        <Button
                          type="button"
                          variant={imageType === 'link' ? 'default' : 'outline'}
                          onClick={() => setImageType('link')}
                          className="flex items-center"
                        >
                          <LinkIcon className="h-4 w-4 mr-2" />
                          URL
                        </Button>
                        <Button
                          type="button"
                          variant={imageType === 'upload' ? 'default' : 'outline'}
                          onClick={() => setImageType('upload')}
                          className="flex items-center"
                        >
                          <Upload className="h-4 w-4 mr-2" />
                          Upload
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="productDescription">Description</Label>
                    <Input
                      id="productDescription"
                      required
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                      className="bg-background/50 border-border/20"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="productImage">
                      {imageType === 'link' ? 'Image URL' : 'Upload Image'}
                    </Label>
                    {imageType === 'link' ? (
                      <div className="space-y-2">
                        <Input
                          id="productImage"
                          value={newProduct.image}
                          onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                          className="bg-background/50 border-border/20"
                          placeholder="https://example.com/image.jpg"
                        />
                        {newProduct.category && unsplashSuggestions[newProduct.category as keyof typeof unsplashSuggestions] && (
                          <div className="mt-2">
                            <p className="text-sm text-muted-foreground mb-2 flex items-center">
                              <Info className="h-4 w-4 mr-1" />
                              Suggested Unsplash images for {newProduct.category}:
                            </p>
                            <div className="flex gap-2">
                              {unsplashSuggestions[newProduct.category as keyof typeof unsplashSuggestions].map((url, index) => (
                                <button
                                  key={index}
                                  type="button"
                                  onClick={() => setNewProduct({...newProduct, image: url})}
                                  className="w-16 h-16 rounded-lg overflow-hidden border-2 border-border hover:border-primary transition-colors"
                                >
                                  <img src={url} alt={`Suggestion ${index + 1}`} className="w-full h-full object-cover" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <Input
                        id="productImage"
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="bg-background/50 border-border/20"
                      />
                    )}
                  </div>
                  
                  <Button type="submit" className="bg-primary hover:bg-primary/90">
                    {editingProduct ? (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        Update Product
                      </>
                    ) : (
                      'Add Product'
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Products List */}
            <Card className="glass-effect border-border/20">
              <CardHeader>
                <CardTitle className="text-primary">All Products ({products.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {products.map(product => (
                    <div key={product.id} className="flex items-center justify-between p-4 bg-card/30 rounded-lg border border-border/20">
                      <div className="flex items-center space-x-4">
                        <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-lg" />
                        <div>
                          <h3 className="font-semibold text-foreground">{product.name}</h3>
                          <p className="text-sm text-muted-foreground">Code: {product.productCode}</p>
                          <p className="text-primary font-medium">৳{product.price.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">Stock: {product.stock} | Category: {product.category}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleEditProduct(product)}
                          className="border-border/20"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleDeleteProduct(product.id)}
                          className="border-destructive/20 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <Card className="glass-effect border-border/20">
              <CardHeader>
                <CardTitle className="text-primary">Order Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orders.length === 0 && (
                    <div className="text-center text-muted-foreground py-8">No orders yet.</div>
                  )}
                  {orders.map(order => (
                    <div key={order.id} className="flex items-center justify-between p-4 bg-card/30 rounded-lg border border-border/20">
                      <div>
                        <h3 className="font-semibold text-foreground">Order #{order.id}</h3>
                        <p className="text-muted-foreground">{order.customer.fullName} ({order.customer.phone})</p>
                        <p className="text-sm text-muted-foreground">{order.customer.address}, {order.customer.city}, {order.customer.district}</p>
                        <p className="text-xs text-muted-foreground">{order.date}</p>
                        <div className="text-xs text-muted-foreground mt-2">
                          {order.items.map(item => (
                            <div key={item.id}>
                              {item.name} x {item.quantity} (৳{item.price})
                            </div>
                          ))}
                        </div>
                        <div className="text-xs text-muted-foreground mt-2">
                          <p>Payment: {order.paymentMethod}</p>
                          {order.shippingOption && (
                            <p>Shipping: {order.shippingOption === 'inside-dhaka' ? 'Inside Dhaka' : 'Outside Dhaka'} (৳{order.shippingCharge})</p>
                          )}
                          <p className={`font-medium ${order.paymentReceived ? 'text-green-500' : 'text-yellow-500'}`}>
                            Payment: {order.paymentReceived ? 'Received' : 'Pending'}
                            {order.paymentReceived && order.paymentReceivedDate && (
                              <span className="text-xs ml-2">({order.paymentReceivedDate})</span>
                            )}
                          </p>
                        </div>
                        <p className="text-primary font-medium mt-2">৳{order.total.toLocaleString()}</p>
                      </div>
                      <div className="text-right space-y-2">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          order.status === 'delivered'
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {order.status}
                        </span>
                        <div className="space-y-2">
                          {order.status === 'pending' && (
                            <Button size="sm" onClick={() => updateOrderStatus(order.id, 'delivered')} className="bg-green-600 text-white w-full">
                              Mark Delivered
                            </Button>
                          )}
                          {!order.paymentReceived ? (
                            <Button 
                              size="sm" 
                              onClick={() => handleMarkPaymentReceived(order.id)} 
                              className="bg-blue-600 text-white w-full"
                            >
                              Received Payment
                            </Button>
                          ) : (
                            <Button 
                              size="sm" 
                              disabled 
                              className="bg-gray-400 text-white w-full cursor-not-allowed"
                            >
                              Payment Received
                            </Button>
                          )}
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button 
                                size="sm" 
                                className="bg-red-600 text-white w-full hover:bg-red-700"
                              >
                                Remove Order
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Order</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete Order #{order.id}? This action cannot be undone and will permanently remove this order from the system.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction 
                                  onClick={() => handleRemoveOrder(order.id)}
                                  className="bg-red-600 hover:bg-red-700"
                                >
                                  Delete Order
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Customers Tab */}
          <TabsContent value="customers">
            <Card className="glass-effect border-border/20">
              <CardHeader>
                <CardTitle className="text-primary">Customer Management ({customerList.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {customerList.length === 0 && (
                    <div className="text-center text-muted-foreground py-8">No customers yet.</div>
                  )}
                  {customerList.map(customer => (
                    <div key={customer.id} className="flex items-center justify-between p-4 bg-card/30 rounded-lg border border-border/20">
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{customer.name}</h3>
                        <p className="text-muted-foreground">{customer.email}</p>
                        <p className="text-sm text-muted-foreground">{customer.phone}</p>
                        <p className="text-xs text-muted-foreground">{customer.address}</p>
                        <p className="text-xs text-muted-foreground">Last order: {customer.lastOrderDate}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-primary">৳{customer.totalSpent.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">{customer.orders} orders</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Categories Tab */}
          <TabsContent value="categories">
            <Card className="glass-effect border-border/20">
              <CardHeader>
                <CardTitle className="text-primary">Category Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Add Category Form */}
                  <Card className="glass-effect border-border/20">
                    <CardHeader>
                      <CardTitle className="text-primary">Add New Category</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleAddCategory} className="space-y-4">
                        <div>
                          <Label htmlFor="newCategory">Category Name</Label>
                          <Input
                            id="newCategory"
                            required
                            placeholder="Enter new category name"
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                          />
                        </div>
                        <Button type="submit" className="bg-primary hover:bg-primary/90">
                          Add Category
                        </Button>
                      </form>
                    </CardContent>
                  </Card>

                  {/* Existing Categories */}
                  <Card className="glass-effect border-border/20">
                    <CardHeader>
                      <CardTitle className="text-primary">Existing Categories</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {categories.map(category => (
                          <div key={category} className="flex items-center justify-between p-4 bg-card/30 rounded-lg border border-border/20">
                            <div className="flex-1">
                              <h3 className="font-semibold text-foreground">{category}</h3>
                            </div>
                            <div className="text-right">
                              <Button 
                                variant="outline" 
                                size="sm" 
                                onClick={() => handleDeleteCategory(category)}
                                className="border-destructive/20 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;
