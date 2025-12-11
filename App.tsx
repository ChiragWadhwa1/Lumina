import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import ChatAssistant from './components/ChatAssistant';
import LoginModal from './components/LoginModal';
import { PRODUCTS } from './constants';
import { Product, CartItem, User } from './types';
import { auth } from './services/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Authentication State
  const [user, setUser] = useState<User | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Monitor Firebase Authentication State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
          email: firebaseUser.email || '',
          avatar: firebaseUser.photoURL || undefined
        });
      }
      // Note: We don't automatically set user to null here if it's not null, 
      // to preserve the "Demo User" state if Firebase is not being used.
      // However, if Firebase explicitly signs out, it emits null.
      // To properly mix Demo + Firebase, we usually rely on Firebase if it's active.
      // If firebaseUser is null, it might just mean no one is logged in via Firebase.
      else {
        // Only clear user if the current user is NOT a demo user (which has a specific email)
        setUser(currentUser => {
            if (currentUser?.email === 'demo@lumina.com') return currentUser;
            return null;
        });
      }
    });

    return () => unsubscribe();
  }, []);

  const handleDemoLogin = (demoUser: User) => {
    setUser(demoUser);
    setIsLoginModalOpen(false);
  };

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { 
        ...product, 
        quantity: 1, 
        selectedColor: product.colors[0], // Default first color
        selectedStorage: product.storage[0] // Default first storage
      }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleLogout = async () => {
    if (user?.email === 'demo@lumina.com') {
        setUser(null);
    } else {
        try {
          await signOut(auth);
        } catch (error) {
          console.error("Error signing out:", error);
        }
    }
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <Header 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)}
        user={user}
        onLoginClick={() => setIsLoginModalOpen(true)}
        onLogoutClick={handleLogout}
      />

      <main>
        <Hero />

        {/* Product Section */}
        <section id="iphone" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight">
              Which iPhone is right for you?
            </h2>
            <p className="text-xl text-gray-500">
              Compare all models and find your perfect match.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {PRODUCTS.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={addToCart} 
              />
            ))}
          </div>
        </section>

        {/* Feature/Marketing Section */}
        <section className="bg-white py-24 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h3 className="text-4xl font-semibold">Trade in your current smartphone.</h3>
                    <p className="text-xl text-gray-500">Get credit toward a new iPhone when you trade in your eligible smartphone. It’s good for you and the planet.</p>
                    <a href="#" className="text-blue-600 hover:underline text-lg font-medium inline-flex items-center">
                        Estimate your trade-in value 
                        <span className="ml-1">→</span>
                    </a>
                </div>
                <div className="rounded-3xl bg-white h-80 flex items-center justify-center overflow-hidden border border-gray-100 p-8">
                    <img 
                        src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-card-40-trade-in-202109?wid=1200&hei=1000&fmt=p-jpg&qlt=95&.v=1630698739000" 
                        alt="Trade In" 
                        className="w-full h-full object-contain hover:scale-105 transition-transform duration-700"
                    />
                </div>
            </div>
        </section>

        <Cart 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          items={cartItems} 
          onRemoveItem={removeFromCart}
        />

        <LoginModal 
          isOpen={isLoginModalOpen} 
          onClose={() => setIsLoginModalOpen(false)} 
          onDemoLogin={handleDemoLogin}
        />

        <ChatAssistant />
      </main>

      <footer className="bg-gray-50 border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-gray-400">
            <p>Copyright © 2024 Lumina Devices. All rights reserved.</p>
            <div className="mt-2 space-x-4">
                <a href="#" className="hover:underline">Privacy Policy</a>
                <a href="#" className="hover:underline">Terms of Use</a>
                <a href="#" className="hover:underline">Sales and Refunds</a>
            </div>
        </div>
      </footer>
    </div>
  );
}

export default App;