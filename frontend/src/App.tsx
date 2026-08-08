/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useEffect } from 'react'; 
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';

// Lazy load pages for performance
const Home = lazy(() => import('./pages/Home'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const Login = lazy(() => import('./pages/Login'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Support = lazy(() => import('./pages/Support'));

// Dashboard Page Import
const Dashboard = lazy(() => import('./pages/Admin/Dashboard'));

import ChatWidget from './components/ChatWidget';

// ========================================================
// 1. PUBLIC LAYOUT: Isme website ke saare common components hain
// ========================================================
const PublicLayout = () => {
  return (
    <div className="flex flex-col min-h-screen relative">
      <Navbar />
      <main className="flex-grow pt-24 md:pt-32">
        <Suspense fallback={<Loader />}>
          <AnimatedRoutes />
        </Suspense>
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
};

// ========================================================
// 2. ANIMATED ROUTES: Isme sirf public website ke pages hain
// ========================================================
const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/support" element={<Support />} />
      </Routes>
    </AnimatePresence>
  );
};

// ========================================================
// 3. MAIN APP COMPONENT: Isme routing ko isolate kar diya hai
// ========================================================
export default function App() {
  
  // Backend Connection Test
  useEffect(() => {
    const apiUrl = (import.meta.env as Record<string, string>).VITE_API_BASE_URL || 'http://localhost:8000/api';
    
    console.log("⏳ Connecting to backend at:", apiUrl);

    fetch(`${apiUrl}/test-connection`)
      .then((response) => response.json())
      .then((data) => {
        console.log("✅ Backend Connected Successfully!");
        console.log("📩 Message from Laravel:", data.message);
      })
      .catch((error) => {
        console.error("❌ Backend Connection Failed!");
        console.error("💡 Tip: check if php artisan serve is running and CORS is published.");
      });
  }, []);

  return (
    <CartProvider>
      <Router>
        <Routes>
          {/* Dashboard Route: Ispe Navbar, Footer aur ChatWidget NAHI dikhega */}
          <Route 
            path="/admin" 
            element={
              <Suspense fallback={<Loader />}>
                <Dashboard />
              </Suspense>
            } 
          />

          {/* Website Routes: Baqi tamam URLs par PublicLayout khulega jismein Navbar/Footer hain */}
          <Route path="/*" element={<PublicLayout />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}