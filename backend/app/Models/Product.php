<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    // Real website ke mutabiq saare columns allow kar diye hain
    protected $fillable = [
        'name',
        'slug',
        'description',
        'price',
        'image',
        'category',
        'stock',
        'status',
    ];
}