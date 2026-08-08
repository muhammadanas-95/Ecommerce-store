<?php

namespace App\Http\Controllers\Product;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Http\Resources\ProductResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    // 1. Saare products dikhane ke liye (GET /api/products)
    public function index()
    {
        $products = Product::latest()->get();
        return ProductResource::collection($products);
    }

    // 2. Naya product save karne ke liye with Image (POST /api/products)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'slug'        => 'required|string|unique:products,slug',
            'price'       => 'required|numeric|min:0',
            'stock'       => 'required|integer|min:0',
            'category'    => 'required|string|max:100',
            'status'      => 'required|in:active,draft',
            'description' => 'nullable|string',
            'image'       => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048', // Max 2MB image asset
        ]);

        // Handle Image File Upload if present
        if ($request->hasFile('image')) {
            // "public/products" folder mein save karega aur link public url banayega
            $path = $request->file('image')->store('products', 'public');
            $validated['image'] = $path;
        }

        $product = Product::create($validated);
        return new ProductResource($product);
    }

    // 3. Ek single product dikhane ke liye (GET /api/products/{id})
    public function show(Product $product)
    {
        return new ProductResource($product);
    }

    // 4. Product update karne ke liye (POST ya PUT /api/products/{id})
    public function update(Request $request, Product $product)
    {
        $validated = $request->validate([
            'name'        => 'sometimes|string|max:255',
            'slug'        => 'sometimes|string|unique:products,slug,' . $product->id,
            'price'       => 'sometimes|numeric|min:0',
            'stock'       => 'sometimes|integer|min:0',
            'category'    => 'sometimes|string|max:100',
            'status'      => 'sometimes|in:active,draft',
            'description' => 'nullable|string',
            'image'       => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        if ($request->hasFile('image')) {
            // Purani image ko storage se delete karna zaroori hai
            if ($product->image) {
                Storage::disk('public')->delete($product->image);
            }
            // Nayi image upload handler
            $path = $request->file('image')->store('products', 'public');
            $validated['image'] = $path;
        }

        $product->update($validated);
        return new ProductResource($product);
    }

    // 5. Product delete karne ke liye (DELETE /api/products/{id})
    public function destroy(Product $product)
    {
        // Database record se pehle storage file clean karna real workflow hai
        if ($product->image) {
            Storage::disk('public')->delete($product->image);
        }

        $product->delete();
        return response()->json(['message' => 'Product and associated media deleted successfully']);
    }
}