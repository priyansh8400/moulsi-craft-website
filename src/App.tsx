import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Providers
import { AuthProvider } from './context/AuthContext';
import { ProductsProvider } from './context/ProductsContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

// Layouts
import { MainLayout } from './layouts/MainLayout';
import { AdminLayout } from './layouts/AdminLayout';

// Shop Pages
import { Home } from './pages/shop/Home';
import { Shop } from './pages/shop/Shop';
import { Categories } from './pages/shop/Categories';
import { ProductDetails } from './pages/shop/ProductDetails';

// Info Pages
import { About } from './pages/info/About';
import { Contact } from './pages/info/Contact';
import { Policies } from './pages/info/Policies';

// Cart & Checkout
import { Cart } from './pages/checkout/Cart';
import { Checkout } from './pages/checkout/Checkout';
import { OrderTracking } from './pages/checkout/OrderTracking';

// Auth Pages
import { Login } from './pages/auth/Login';
import { Signup } from './pages/auth/Signup';
import { ForgotPassword } from './pages/auth/ForgotPassword';

// Account Pages
import { Profile } from './pages/account/Profile';

// Admin Pages
import { Dashboard } from './pages/admin/Dashboard';
import { AdminProducts } from './pages/admin/AdminProducts';
import { AdminInventory } from './pages/admin/AdminInventory';
import { AdminBanners } from './pages/admin/AdminBanners';
import { AdminCoupons } from './pages/admin/AdminCoupons';
import { AdminCustomers } from './pages/admin/AdminCustomers';
import { AdminOrders } from './pages/admin/AdminOrders';

export const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <ProductsProvider>
          <CartProvider>
            <WishlistProvider>
              <Routes>
                
                {/* Customer Storefront Routes */}
                <Route path="/" element={<MainLayout />}>
                  <Route index element={<Home />} />
                  <Route path="shop" element={<Shop />} />
                  <Route path="categories" element={<Categories />} />
                  <Route path="product/:id" element={<ProductDetails />} />
                  
                  {/* Informational */}
                  <Route path="about" element={<About />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="policies" element={<Policies />} />
                  
                  {/* Cart / Checkouts */}
                  <Route path="cart" element={<Cart />} />
                  <Route path="checkout" element={<Checkout />} />
                  <Route path="order-tracking" element={<OrderTracking />} />
                  <Route path="order-tracking/:orderId" element={<OrderTracking />} />
                  
                  {/* Authentication */}
                  <Route path="login" element={<Login />} />
                  <Route path="signup" element={<Signup />} />
                  <Route path="forgot-password" element={<ForgotPassword />} />
                  
                  {/* Customer Profile Hub */}
                  <Route path="profile" element={<Profile />} />
                  {/* Redirect child folders back to hub */}
                  <Route path="profile/addresses" element={<Navigate to="/profile" replace />} />
                  <Route path="profile/orders" element={<Navigate to="/profile" replace />} />
                </Route>

                {/* Administration Console Routes */}
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<Dashboard />} />
                  <Route path="products" element={<AdminProducts />} />
                  <Route path="inventory" element={<AdminInventory />} />
                  <Route path="banners" element={<AdminBanners />} />
                  <Route path="coupons" element={<AdminCoupons />} />
                  <Route path="customers" element={<AdminCustomers />} />
                  <Route path="orders" element={<AdminOrders />} />
                </Route>

                {/* Catch-all fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />

              </Routes>
            </WishlistProvider>
          </CartProvider>
        </ProductsProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
