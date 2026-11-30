<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProductResource;
use App\Models\Offer;
use App\Models\Product;
use App\Models\Seller;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    /**
     * The sort orders allowed on the store page.
     *
     * @var list<string>
     */
    protected const SORTS = [
        'title_asc',
        'title_desc',
        'newest',
        'oldest',
        'price_asc',
        'price_desc',
        'best_selling',
    ];

    /**
     * Display every available product with optional filters.
     */
    public function index(Request $request): Response
    {
        $search = $request->string('search')->trim()->toString();
        $genre = $request->string('genre')->trim()->toString();
        $platform = $request->string('platform')->trim()->toString();
        $seller = $request->string('seller')->trim()->toString();
        $minPrice = $request->filled('min_price') ? max(0, $request->float('min_price')) : null;
        $maxPrice = $request->filled('max_price') ? max(0, $request->float('max_price')) : null;
        $sort = in_array($request->string('sort')->toString(), self::SORTS, true)
            ? $request->string('sort')->toString()
            : 'title_asc';

        $query = Product::query()->with(['offers.seller']);

        if ($search !== '') {
            $query->where(function (Builder $query) use ($search): void {
                $query->whereLike('title', "%{$search}%")
                    ->orWhereLike('description', "%{$search}%");
            });
        }

        if ($genre !== '') {
            $query->where('genre', $genre);
        }

        if ($platform !== '') {
            $query->where('platform', $platform);
        }

        if ($seller !== '') {
            $query->whereHas('offers', function (Builder $query) use ($seller): void {
                $query->where('seller_id', $seller);
            });
        }

        // Price filters match against any offer; prices are entered in whole currency units.
        if ($minPrice !== null) {
            $query->whereHas('offers', function (Builder $query) use ($minPrice): void {
                $query->where('price_cents', '>=', (int) round($minPrice * 100));
            });
        }

        if ($maxPrice !== null) {
            $query->whereHas('offers', function (Builder $query) use ($maxPrice): void {
                $query->where('price_cents', '<=', (int) round($maxPrice * 100));
            });
        }

        $this->applySorting($query, $sort);

        return Inertia::render('store', [
            'products' => ProductResource::collection($query->get()),
            'filters' => [
                'search' => $search,
                'genre' => $genre,
                'platform' => $platform,
                'seller' => $seller,
                'min_price' => $minPrice !== null ? (string) $minPrice : '',
                'max_price' => $maxPrice !== null ? (string) $maxPrice : '',
                'sort' => $sort,
            ],
            'options' => [
                'genres' => Product::query()->distinct()->orderBy('genre')->pluck('genre')->values(),
                'platforms' => Product::query()->distinct()->orderBy('platform')->pluck('platform')->values(),
                'sellers' => Seller::query()->orderBy('name')->get(['id', 'name']),
                'sorts' => self::SORTS,
            ],
        ]);
    }

    /**
     * Display a single product with all of its sellers.
     */
    public function show(Product $product): Response
    {
        $product->load(['offers' => fn ($query) => $query->orderBy('price_cents'), 'offers.seller']);

        return Inertia::render('products/show', [
            'product' => ProductResource::make($product),
        ]);
    }

    /**
     * Apply an allow-listed sort order.
     *
     * @param  Builder<Product>  $query
     */
    protected function applySorting(Builder $query, string $sort): void
    {
        $minPrice = Offer::query()
            ->selectRaw('min(price_cents)')
            ->whereColumn('products.id', 'offers.product_id');

        match ($sort) {
            'title_desc' => $query->orderByDesc('title'),
            'newest' => $query->orderByRaw('release_date is null')->orderByDesc('release_date')->orderBy('title'),
            'oldest' => $query->orderByRaw('release_date is null')->orderBy('release_date')->orderBy('title'),
            'price_asc' => $query->orderBy($minPrice, 'asc')->orderBy('title'),
            'price_desc' => $query->orderBy($minPrice, 'desc')->orderBy('title'),
            'best_selling' => $query->orderByDesc('units_sold')->orderBy('title'),
            default => $query->orderBy('title'),
        };
    }
}
