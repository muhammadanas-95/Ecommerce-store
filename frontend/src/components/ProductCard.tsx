/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Product } from '../data/products';
import { Plus, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="glass rounded-[2rem] p-4 flex flex-col group h-full"
    >
      <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <Link
            to={`/product/${product.id}`}
            className="w-full bg-white text-primary py-2.5 rounded-xl flex items-center justify-center gap-2 font-medium translate-y-4 group-hover:translate-y-0 transition-transform"
          >
            Details <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <span className="text-[10px] font-bold uppercase tracking-widest text-accent mb-1">
          {product.category}
        </span>
        <h3 className="text-xl font-display font-bold mb-1 truncate group-hover:text-accent transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-400 text-sm line-clamp-2 mb-4 flex-1">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-2xl font-display font-medium">
            Rs{product.price.toLocaleString()}
          </span>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="w-10 h-10 bg-white/10 hover:bg-white text-white hover:text-primary rounded-full flex items-center justify-center transition-colors"
          >
            <Plus size={20} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
