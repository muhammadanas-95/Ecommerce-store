import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';

const Products: React.FC = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  const initialQuery = queryParams.get('q') || '';
  const initialCategory = queryParams.get('cat') || 'All';

  const [products, setProducts] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState<number>(300000);
  const [loading, setLoading] = useState(true);

  // Sync state with URL params when navigation happens from the Navbar
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('cat');
    if (cat) {
      setSelectedCategory(cat);
    } else {
      setSelectedCategory('All');
    }
    
    const q = params.get('q');
    if (q) {
      setSearchQuery(q);
    } else {
      setSearchQuery('');
    }
  }, [location.search]);

  const categories = [
    { value: 'All', label: 'All' },
    { value: 'Laptops', label: 'Laptops & PCs' },
    { value: 'Mice-Keyboards', label: 'Mice & Keyboards' },
    { value: 'Audio', label: 'Audio & Headsets' },
    { value: 'Smartphones', label: 'Smartphones' },
    { value: 'Gaming', label: 'Gaming Accessories' },
  ];

  // FETCH FROM LARAVEL
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/products');
        const data = await response.json();

        console.log("Products API:", data);

        if (Array.isArray(data)) {
          setProducts(data);
        } else if (Array.isArray(data.data)) {
          setProducts(data.data);
        } else if (Array.isArray(data.products)) {
          setProducts(data.products);
        } else {
          setProducts([]);
        }

      } catch (error) {
        console.error(error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // FILTER PRODUCTS
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === 'All' ||
        product.category === selectedCategory;

      const matchesPrice = product.price <= priceRange;

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [products, searchQuery, selectedCategory, priceRange]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 py-8"
    >
      {/* HEADER */}
      <div className="flex flex-col items-center text-center mb-16">
        <h1 className="text-5xl font-bold mb-6">
          Explore the <span className="text-accent">Collection</span>
        </h1>

        <SearchBar onSearch={setSearchQuery} />
      </div>

      <div className="flex flex-col lg:flex-row gap-12">

        {/* FILTERS */}
        <aside className="lg:w-64 shrink-0">
          <div className="glass rounded-3xl p-6">

            <div className="flex items-center gap-2 mb-8 text-accent">
              <SlidersHorizontal size={20} />
              <h3 className="font-bold text-xs uppercase">
                Filters
              </h3>
            </div>

            {/* CATEGORY */}
            <div className="mb-10">
              <label className="block text-sm font-semibold mb-4 text-gray-400">
                Category
              </label>

              <div className="space-y-2">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setSelectedCategory(cat.value)}
                    className={`w-full text-left px-4 py-2 rounded-xl text-sm transition-all ${
                      selectedCategory === cat.value
                        ? 'bg-accent text-black font-bold'
                        : 'hover:bg-white/5 text-gray-400'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* PRICE */}
            <div>
              <div className="flex justify-between mb-4">
                <label className="text-sm text-gray-400">
                  Max Price
                </label>
                <span className="text-accent font-bold">
                  Rs {priceRange}
                </span>
              </div>

              <input
                type="range"
                min="100"
                max="300000"
                step="100"
                value={priceRange}
                onChange={(e) =>
                  setPriceRange(parseInt(e.target.value))
                }
                className="w-full"
              />
            </div>
          </div>
        </aside>

        {/* PRODUCTS */}
        <div className="flex-1">

          <div className="flex justify-between mb-8">
            <p className="text-gray-500 text-sm">
              Showing{' '}
              <span className="text-white font-bold">
                {filteredProducts.length}
              </span>{' '}
              results
            </p>
          </div>

          {/* LOADING */}
          {loading ? (
            <div className="text-center text-gray-400 py-20">
              Loading products...
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              <AnimatePresence>
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    <ProductCard
                      product={{
                        ...product,
                        image: product.image_url, // IMPORTANT FIX
                      }}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* EMPTY STATE */}
          {!loading && filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-2">
                No gadgets found
              </h3>
              <p className="text-gray-500">
                Try adjusting filters or search
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Products;
