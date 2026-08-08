/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, placeholder = "Search gadgets..." }) => {
  return (
    <div className="relative group max-w-2xl w-full">
      <div className="absolute inset-0 bg-accent/20 blur-2xl opacity-0 group-focus-within:opacity-100 transition-opacity bg-accent" />
      <div className="relative flex items-center glass rounded-full px-6 py-4 border-white/5 focus-within:border-accent/50 transition-all duration-500">
        <Search className="w-5 h-5 text-gray-500 group-focus-within:text-accent transition-colors" />
        <input
          type="text"
          onChange={(e) => onSearch(e.target.value)}
          placeholder={placeholder}
          className="bg-transparent border-none focus:ring-0 text-white placeholder-gray-500 ml-4 w-full outline-none"
        />
      </div>
    </div>
  );
};

export default SearchBar;
