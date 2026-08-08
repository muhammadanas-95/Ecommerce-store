import React, { useEffect, useState } from 'react';

interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  stock: number;
 category: string;
  status: string;
  description: string;
  image_url?: string;
}

export default function ProductsList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // FETCH PRODUCTS FROM LARAVEL
  const fetchProducts = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/products');

      const data = await response.json();

      console.log('Laravel Response:', data);

      // Handle Different API Structures
      if (Array.isArray(data)) {
        setProducts(data);
      } else if (Array.isArray(data.products)) {
        setProducts(data.products);
      } else if (Array.isArray(data.data)) {
        setProducts(data.data);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error('Fetch Error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // DELETE PRODUCT
  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this product?'
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/products/${id}`,
        {
          method: 'DELETE',
          headers: {
            Accept: 'application/json',
          },
        }
      );

      const result = await response.json();

      if (response.ok) {
        alert('✅ Product deleted successfully');

        setProducts((prev) =>
          prev.filter((product) => product.id !== id)
        );
      } else {
        alert(result.message || 'Delete failed');
      }
    } catch (error) {
      console.error(error);
      alert('❌ Server Error');
    }
  };

  // EDIT BUTTON
  const handleEdit = (id: number) => {
    alert(`Edit Product ID: ${id}`);
  };

  // LOADING UI
  if (loading) {
    return (
      <div className="text-center py-10 text-gray-500 text-lg">
        Loading products...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-5">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            📦 Products List
          </h1>

          <p className="text-gray-500 mt-1">
            Manage all store products here
          </p>
        </div>

        <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl text-sm font-semibold">
          Total Products: {products.length}
        </div>
      </div>

      {/* NO PRODUCTS */}
      {products.length === 0 ? (
        <div className="bg-white border rounded-2xl p-10 text-center shadow-sm">
          <div className="text-5xl mb-3">📦</div>

          <h2 className="text-xl font-bold text-gray-700">
            No Products Found
          </h2>

          <p className="text-gray-500 mt-2">
            Add products from Add Product tab
          </p>
        </div>
      ) : (
        // PRODUCTS GRID
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {products?.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* IMAGE */}
              <div className="h-56 bg-gray-100 overflow-hidden flex items-center justify-center">
                {product.image_url ? (
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-6xl">🖼️</div>
                )}
              </div>

              {/* CONTENT */}
              <div className="p-5 space-y-4">
                {/* TITLE */}
                <div>
                  <h2 className="text-xl font-bold text-gray-800 line-clamp-1">
                    {product.name}
                  </h2>

                  <p className="text-xs text-gray-400 mt-1">
                    {product.slug}
                  </p>
                </div>

                {/* PRICE & STOCK */}
                <div className="flex items-center justify-between">
                  <div className="text-blue-600 font-bold text-lg">
                    Rs. {product.price}
                  </div>

                  <div className="text-sm text-gray-500">
                    Stock: {product.stock}
                  </div>
                </div>

                {/* CATEGORY & STATUS */}
                <div className="flex items-center justify-between">
                  <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">
                    {product.category}
                  </span>

                  <span
                    className={`text-xs px-3 py-1 rounded-full font-medium ${
                      product.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {product.status}
                  </span>
                </div>

                {/* DESCRIPTION */}
                <p className="text-sm text-gray-500 line-clamp-3">
                  {product.description}
                </p>

                {/* ACTION BUTTONS */}
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => handleEdit(product.id)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl transition-all font-medium"
                  >
                    ✏️ Edit
                  </button>

                  <button
                    onClick={() => handleDelete(product.id)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-xl transition-all font-medium"
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}