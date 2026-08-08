/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';

const Cart: React.FC = () => {
  const { cart, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl mx-auto px-4 py-24 text-center"
      >
        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8">
          <ShoppingBag size={40} className="text-gray-500" />
        </div>
        <h1 className="text-4xl font-display font-bold mb-4">Your cart is empty</h1>
        <p className="text-gray-400 mb-10">Looks like you haven't added any tech to your collection yet.</p>
        <Link to="/products">
          <Button size="lg">Start Shopping</Button>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 py-12"
    >
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-4xl font-display font-bold">Shopping <span className="text-accent">Bag</span></h1>
        <button
          onClick={clearCart}
          className="flex items-center gap-2 text-gray-500 hover:text-red-400 transition-colors text-sm font-bold uppercase tracking-widest"
        >
          <Trash2 size={16} /> Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence>
            {cart.map((item) => (
              <CartItem
                key={item.id}
                {...item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </AnimatePresence>
        </div>

        <div className="lg:col-span-1">
          <div className="glass rounded-[2rem] p-8 sticky top-32">
            <h3 className="text-xl font-bold mb-8">Order Summary</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>${cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span className="text-accent">Calculated at checkout</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Tax</span>
                <span>$0.00</span>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                <span className="font-bold text-lg">Total</span>
                <span className="text-3xl font-display font-bold text-accent">
                  ${cartTotal.toLocaleString()}
                </span>
              </div>
            </div>

            <Button fullWidth size="lg" className="mb-4">
              Proceed to Checkout <ArrowRight size={20} className="ml-2" />
            </Button>
            
            <p className="text-[10px] text-gray-500 text-center uppercase tracking-widest font-bold">
              Secure checkout powered by Stripe
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Cart;
