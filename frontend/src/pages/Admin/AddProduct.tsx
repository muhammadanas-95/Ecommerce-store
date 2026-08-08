import React, { useState, useEffect } from 'react';

export default function AddProductTab() {
  // Real Form State matching Laravel DB Columns
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    price: '',
    stock: '',
    category: 'Laptops', 
    status: 'active',    
    description: ''
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  // Helper Function: Auto-generate slug from product name dynamically
  useEffect(() => {
    const generatedSlug = formData.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9 -]/g, '') // Remove invalid characters
      .replace(/\s+/g, '-')       // Replace spaces with hyphens
      .replace(/-+/g, '-');       // Remove duplicate hyphens
    
    setFormData(prev => ({ ...prev, slug: generatedSlug }));
  }, [formData.name]);

  // Centralized Input Change Handler taake typing freeze na ho
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle Image Selection & Live Preview
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file)); 
    }
  };

  // Form Submit Handler connecting to Laravel
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Initializing Multipart FormData for file uploads
    const dataToSend = new FormData();
    dataToSend.append('name', formData.name);
    dataToSend.append('slug', formData.slug);
    dataToSend.append('price', formData.price);
    dataToSend.append('stock', formData.stock);
    dataToSend.append('category', formData.category);
    dataToSend.append('status', formData.status);
    dataToSend.append('description', formData.description);
    
    if (imageFile) {
      dataToSend.append('image', imageFile); 
    }

    try {
      // 🟢 REAL API HIT TO LARAVEL BACKEND
      const response = await fetch('http://127.0.0.1:8000/api/products', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          // Content-Type manually nahi lagate, browser boundary khud set karta hai FormData ke liye
        },
        body: dataToSend,
      });

      const result = await response.json();

      if (response.ok) {
        alert(`🎉 Success: ${result.message}`);
        
        // Reset Form Inputs after absolute success
        setFormData({ name: '', slug: '', price: '', stock: '', category: 'Laptops', status: 'active', description: '' });
        setImageFile(null);
        setImagePreview(null);
      } else {
        console.error("Validation Errors:", result.errors);
        alert(`❌ Error: ${result.message || 'Failed to save product'}`);
      }

    } catch (error) {
      console.error("API Connection Error:", error);
      alert("❌ Backend server se connection nahi ho pa raha! Check karein Laravel run ho raha hai.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto text-gray-800">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-800">Publish Store Product</h3>
        <p className="text-gray-500 text-sm">Add detailed pricing, stocks, categories, and media assets for Tech Mart clients.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT & CENTER COLUMNS: TEXT DETAILS */}
        <div className="lg:col-span-2 space-y-5">
          
          {/* Product Name & Slug */}
          <div className="bg-white p-5 border border-gray-100 rounded-xl shadow-sm space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Product Name</label>
              <input 
                type="text" 
                name="name"
                required 
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none transition-all" 
                placeholder="e.g., Apple MacBook Pro M3"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-500 mb-1.5">SEO URL Slug</label>
              <input 
                type="text" 
                name="slug"
                disabled
                value={formData.slug}
                className="w-full bg-gray-50 text-gray-500 border border-gray-200 p-3 rounded-xl font-mono text-xs focus:outline-none cursor-not-allowed" 
                placeholder="apple-macbook-pro-m3"
              />
            </div>
          </div>

          {/* Pricing & Stock Grid */}
          <div className="bg-white p-5 border border-gray-100 rounded-xl shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Price (PKR / Rs.)</label>
              <div className="relative">
                <span className="absolute left-3.5 top-3 text-gray-400 font-medium text-sm">Rs.</span>
                <input 
                  type="number" 
                  name="price"
                  required 
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full border border-gray-200 pl-11 pr-4 p-3 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none transition-all" 
                  placeholder="245000"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Stock Units Available</label>
              <input 
                type="number" 
                name="stock"
                required 
                value={formData.stock}
                onChange={handleChange}
                className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none transition-all" 
                placeholder="15"
              />
            </div>
          </div>

          {/* Description Textarea */}
          <div className="bg-white p-5 border border-gray-100 rounded-xl shadow-sm">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Product Specifications & Description</label>
            <textarea 
              rows={6}
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none transition-all text-sm leading-relaxed" 
              placeholder="Enter comprehensive specs, warranty information, box content details..."
            ></textarea>
          </div>
        </div>

        {/* RIGHT COLUMN: CONTROLS & MEDIA UPLOADER */}
        <div className="space-y-5">
          
          {/* Organization & Category Selector */}
          <div className="bg-white p-5 border border-gray-100 rounded-xl shadow-sm space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Store Category</label>
              <select 
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none bg-white text-sm"
              >
                <option value="Laptops">💻 Laptops & PCs</option>
                <option value="Mice-Keyboards">🖱️ Mice & Keyboards</option>
                <option value="Audio">🎧 Audio & Headsets</option>
                <option value="Smartphones">📱 Smartphones</option>
                <option value="Gaming">🎮 Gaming Accessories</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Visibility Status</label>
              <select 
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none bg-white text-sm"
              >
                <option value="active">🟢 Active (Instantly Live)</option>
                <option value="draft">📁 Draft (Keep Hidden)</option>
              </select>
            </div>
          </div>

          {/* Media Upload Area */}
          <div className="bg-white p-5 border border-gray-100 rounded-xl shadow-sm space-y-3">
            <label className="block text-sm font-semibold text-gray-700">Product Featured Image</label>
            
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:bg-gray-50/50 transition-colors relative group">
              {imagePreview ? (
                <div className="relative">
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="w-full h-44 object-contain rounded-lg bg-gray-50"
                  />
                  <button
                    type="button"
                    onClick={() => { setImageFile(null); setImagePreview(null); }}
                    className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full text-xs shadow-md hover:bg-red-600 transition-colors"
                  >
                    ✕ Remove
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer block py-8">
                  <div className="text-3xl mb-2 text-gray-400">🖼️</div>
                  <span className="text-blue-600 font-semibold text-sm block hover:underline">Upload Image File</span>
                  <span className="text-xs text-gray-400 mt-1 block">Supports JPG, PNG or WEBP (Max 2MB)</span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageChange} 
                    className="hidden" 
                  />
                </label>
              )}
            </div>
          </div>

          {/* Submit Action Button */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center space-x-2 disabled:bg-blue-400"
          >
            {loading ? (
              <span>Processing...</span>
            ) : (
              <>
                <span>🚀</span>
                <span>Publish Product to Store</span>
              </>
            )}
          </button>

        </div>

      </form>
    </div>
  );
}