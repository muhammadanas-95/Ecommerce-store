import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Smartphone,
  Laptop,
  Headphones,
  Keyboard,
  Gamepad2,
  Sparkles,
  ShieldCheck,
  Zap,
} from "lucide-react";

import CategoryCard from "../components/CategoryCard";
import Button from "../components/Button";

const Home: React.FC = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  const categories = [
    { value: "Laptops", name: "Laptops & PCs", icon: Laptop },
    { value: "Mice-Keyboards", name: "Mice & Keyboards", icon: Keyboard },
    { value: "Audio", name: "Audio & Headsets", icon: Headphones },
    { value: "Smartphones", name: "Smartphones", icon: Smartphone },
    { value: "Gaming", name: "Gaming Accessories", icon: Gamepad2 },
  ];

  const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  // FETCH PRODUCTS FROM LARAVEL
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/products");
        const data = await response.json();

        if (Array.isArray(data)) setProducts(data);
        else if (Array.isArray(data.data)) setProducts(data.data);
        else if (Array.isArray(data.products)) setProducts(data.products);
        else setProducts([]);
      } catch (error) {
        console.error(error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // 🔥 FEATURED LOGIC (VIEW ALL CONTROL)
  const featured = showAll ? products : products.slice(0, 3);

  return (
    <motion.div className="pb-20">
      {/* HERO */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-4 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[150px]" />

        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8">
            <Sparkles size={15} />
            <span className="text-xs uppercase tracking-widest text-gray-400">
              WHOLE SALE PRICE
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-8">
            Your One-Stop Tech<br />
            <span className="text-gradient">Destination</span>
          </h1>

          <p className="text-gray-400 mb-10 text-lg">
            Find the best deals on smartphones, laptops, smartwatches, headphones, and accessories.
          </p>

          <div className="flex gap-4 justify-center">
            <Button onClick={() => navigate("/products")}>
              Shop Now <ArrowRight className="ml-2" />
            </Button>

            <Button variant="outline">Explore Features</Button>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              {...fadeUp}
              transition={{ delay: i * 0.1 }}
            >
              <CategoryCard
                name={cat.name}
                icon={cat.icon}
                onClick={() => navigate(`/products?cat=${encodeURIComponent(cat.value)}`)}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-white/[0.02] py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-4xl font-bold">Featured Tech</h2>
              <p className="text-gray-500">Live products from backend</p>
            </div>

            {/* VIEW ALL BUTTON */}
            <Button variant="ghost" onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show Less" : "View All"}
            </Button>
          </div>

          {/* LOADING */}
          {loading ? (
            <p className="text-center text-gray-400">Loading products...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featured.map((product) => (
                <motion.div
                  key={product.id}
                  {...fadeUp}
                  className="bg-white/5 p-4 rounded-2xl"
                >
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-xl mb-4"
                  />

                  <h3 className="text-xl font-bold">{product.name}</h3>

                  <p className="text-sm text-gray-400">{product.description}</p>

                  <div className="flex justify-between mt-3">
                    {/* 🔥 EXACT PRICE (NO $ / RS) */}
                    <span className="text-blue-500 font-bold">
                      {product.price}
                    </span>

                    <span className="text-gray-400 text-sm">
                      Stock: {product.stock}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* TRUST */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-12 text-center">
          <div>
            <ShieldCheck className="mx-auto text-green-400" size={40} />
            <h3 className="font-bold mt-4">Secure Payments</h3>
          </div>

          <div>
            <Zap className="mx-auto text-blue-400" size={40} />
            <h3 className="font-bold mt-4">Fast Delivery</h3>
          </div>

          <div>
            <Sparkles className="mx-auto text-purple-400" size={40} />
            <h3 className="font-bold mt-4">Premium Support</h3>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
