import { lazy, Suspense, useContext, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { StoreContext } from './context/StoreContextContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';
import CartDrawer from './components/CartDrawer';
import { Skeleton, Toast } from './components/ui';

import AdminRoute from './components/AdminRoute';
import Chatbot from './components/Chatbot'; // Import the Chatbot component

const HomePage = lazy(() => import('./pages/HomePage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const ProductPage = lazy(() => import('./pages/ProductPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const DashboardHome = lazy(() => import('./pages/admin/DashboardHome'));
const AdminProducts = lazy(() => import('./pages/admin/AdminProducts'));
const AdminOrders = lazy(() => import('./pages/admin/AdminOrders'));
const AdminChat = lazy(() => import('./pages/admin/AdminChat'));

const RouteFallback = () => <div className="mx-auto grid min-h-[50vh] max-w-7xl grid-cols-2 gap-5 px-4 py-8 sm:grid-cols-4">{[1,2,3,4].map(i => <Skeleton key={i} className="h-72" />)}</div>;

// Toast notification component
const ToastNotification = () => {
  const { toast } = useContext(StoreContext);
  if (!toast) return null;
  return <Toast message={toast} />;
};

// 1. Create a layout shell for the customer-facing pages
const StorefrontLayout = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const { cartCount } = useContext(StoreContext);
  return (
    <div className="min-h-screen bg-canvas font-sans text-foreground">
      <Navbar onCartOpen={() => setCartOpen(true)} />
      <main className="mx-auto min-h-[70vh] max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <Outlet />
      </main>
      <Footer />
      <MobileBottomNav cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      
      {/* 👇 We place the Chatbot here so it ONLY shows up for customers, not in the Admin panel! */}
      <Chatbot />
      <ToastNotification />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <Router>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
          
          {/* 🛒 STOREFRONT ROUTES (Includes Navbar, max-width container, AND Chatbot) */}
          <Route element={<StorefrontLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>

          {/* 🔒 PROTECTED ADMIN SECTION (Full width, independent layout, NO Chatbot) */}
          <Route element={<AdminRoute />}>
            {/* The AdminDashboard component here holds your Sidebar and <Outlet /> */}
            <Route path="/admin" element={<AdminDashboard />}>
              <Route index element={<DashboardHome />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="chat" element={<AdminChat />} />
            </Route>
          </Route>

          </Routes>
        </Suspense>
      </Router>
    </StoreProvider>
  );
}
