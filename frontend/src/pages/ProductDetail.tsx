/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { products, Product } from '../data/products';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import { ChevronLeft, Shield, Truck, RefreshCw, ShoppingBag, CheckCircle2 } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const found = products.find((p) => p.id === id);
    if (found) {
      setProduct(found);
      window.scrollTo(0, 0);
    } else {
      navigate('/products');
    }
  }, [id, navigate]);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 py-8"
    >
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-12"
      >
        <ChevronLeft size={20} /> Back to browsing
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        {/* Gallery */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="space-y-4"
        >
          <div className="glass rounded-[3rem] overflow-hidden aspect-square flex items-center justify-center p-8">
            <motion.img
              layoutId={`img-${product.id}`}
              src={product.image}
              alt={product.name}
              className="max-w-full max-h-full object-contain"
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass rounded-3xl aspect-square opacity-50 hover:opacity-100 cursor-pointer overflow-hidden">
                 <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex flex-col"
        >
          <span className="text-accent font-bold uppercase tracking-[0.3em] text-xs mb-4">
            {product.category}
          </span>
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">{product.name}</h1>
          <p className="text-3xl font-display font-medium text-white mb-8">
            Rs{product.price.toLocaleString()}
          </p>
          <p className="text-gray-400 text-lg leading-relaxed mb-10">
            {product.description}
          </p>

          <div className="space-y-6 mb-12">
            <h4 className="font-bold text-sm uppercase tracking-widest text-gray-500">Specifications</h4>
            <div className="grid grid-cols-2 gap-y-4 gap-x-8">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="border-b border-white/5 pb-2">
                  <p className="text-[10px] text-gray-500 uppercase font-bold">{key}</p>
                  <p className="text-sm font-medium">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-auto">
            <Button
              size="lg"
              fullWidth
              onClick={handleAddToCart}
              className="relative !py-5"
            >
              {added ? (
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={20} /> Added to Cart
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <ShoppingBag size={20} /> Add to Cart
                </span>
              )}
            </Button>
            <Button variant="outline" size="lg" fullWidth>
              Compare
            </Button>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-3 gap-4 mt-12 pt-12 border-t border-white/5">
            <div className="text-center">
              <Truck className="w-6 h-6 mx-auto mb-2 text-gray-500" />
              <p className="text-[10px] uppercase font-bold text-gray-500">Free Delivery</p>
            </div>
            <div className="text-center">
              <Shield className="w-6 h-6 mx-auto mb-2 text-gray-500" />
              <p className="text-[10px] uppercase font-bold text-gray-500">2Y Warranty</p>
            </div>
            <div className="text-center">
              <RefreshCw className="w-6 h-6 mx-auto mb-2 text-gray-500" />
              <p className="text-[10px] uppercase font-bold text-gray-500">Easy Returns</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section>
          <h2 className="text-3xl font-display font-bold mb-10">You might also like</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
};

export default ProductDetail;
