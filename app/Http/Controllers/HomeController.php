<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProductResource;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Display the homepage with a banner and the best-selling products.
     */
    public function index(): Response
    {
        $bestSellers = Product::query()
            ->with(['offers.seller'])
            ->orderByDesc('units_sold')
            ->orderBy('title')
            ->limit(8)
            ->get();

        return Inertia::render('home', [
            'bestSellers' => ProductResource::collection($bestSellers),
        ]);
    }
}
