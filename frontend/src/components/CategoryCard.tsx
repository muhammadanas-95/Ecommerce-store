/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface CategoryCardProps {
  name: string;
  icon: LucideIcon;
  count?: number;
  isSelected?: boolean;
  onClick?: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ name, icon: Icon, count, isSelected, onClick }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`glass rounded-3xl p-6 flex flex-col items-center gap-4 transition-all duration-300 w-full min-w-[120px] ${
        isSelected ? 'border-accent/40 bg-accent/10 shadow-[0_0_30px_rgba(0,212,255,0.1)]' : 'hover:border-white/20'
      }`}
    >
      <div className={`p-4 rounded-2xl ${isSelected ? 'bg-accent text-primary' : 'bg-white/5 text-gray-400'}`}>
        <Icon size={24} />
      </div>
      <div className="text-center">
        <h4 className={`font-semibold text-sm ${isSelected ? 'text-white' : 'text-gray-400'}`}>
          {name}
        </h4>
        {count !== undefined && (
          <p className="text-[10px] text-gray-500 mt-1 uppercase font-bold tracking-widest">
            {count} Products
          </p>
        )}
      </div>
    </motion.button>
  );
};

export default CategoryCard;
