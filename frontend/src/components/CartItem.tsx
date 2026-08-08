/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Trash2, Plus, Minus } from 'lucide-react';
import { motion } from 'motion/react';

interface CartItemProps {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

const CartItem: React.FC<CartItemProps> = ({
  id,
  name,
  price,
  image,
  quantity,
  onUpdateQuantity,
  onRemove,
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="glass rounded-3xl p-4 flex items-center gap-6"
    >
      <div className="w-24 h-24 rounded-2xl overflow-hidden bg-white/5 shrink-0">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-display font-bold text-lg truncate mb-1">{name}</h4>
        <p className="text-accent font-medium">${price.toLocaleString()}</p>
      </div>

      <div className="flex items-center glass rounded-full p-1 gap-2">
        <button
          onClick={() => onUpdateQuantity(id, -1)}
          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
        >
          <Minus size={16} />
        </button>
        <span className="w-8 text-center font-bold">{quantity}</span>
        <button
          onClick={() => onUpdateQuantity(id, 1)}
          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
        >
          <Plus size={16} />
        </button>
      </div>

      <button
        onClick={() => onRemove(id)}
        className="p-3 text-gray-500 hover:text-red-400 transition-colors"
      >
        <Trash2 size={20} />
      </button>
    </motion.div>
  );
};

export default CartItem;
