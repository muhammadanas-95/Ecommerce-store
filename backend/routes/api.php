<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Product\ProductController;

// 1. Connection check route
Route::get('/test-connection', function () {
    return response()->json([
        'status' => 'success',
        'message' => 'Zabardast! React aur Laravel ka connection kamyab ho gaya hai.'
    ]);
});

// 2. Main API Resource Routes for Products (Hamesha closure brackets ke bahar rahega)
Route::apiResource('products', ProductController::class);