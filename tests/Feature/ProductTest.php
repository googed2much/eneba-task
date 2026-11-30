<?php

use App\Models\Offer;
use App\Models\Product;
use App\Models\Seller;
use Inertia\Testing\AssertableInertia;

it('shows product details', function () {
    $product = Product::factory()->create([
        'title' => 'Elden Ring',
        'genre' => 'RPG',
        'platform' => 'PC',
    ]);

    $this->get('/products/'.$product->slug)
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('products/show')
            ->where('product.title', 'Elden Ring')
            ->where('product.genre', 'RPG')
            ->where('product.platform', 'PC')
            ->where('product.slug', $product->slug)
        );
});

it('shows multiple sellers for a product', function () {
    $product = Product::factory()->create();
    $sellerA = Seller::factory()->create(['name' => 'PlayMaster']);
    $sellerB = Seller::factory()->create(['name' => 'GameZone']);

    Offer::factory()->for($product)->for($sellerA)->create(['price_cents' => 1000]);
    Offer::factory()->for($product)->for($sellerB)->create(['price_cents' => 2000]);

    $this->get('/products/'.$product->slug)
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->has('product.offers', 2)
            ->where('product.offers.0.seller.name', 'PlayMaster')
            ->where('product.offers.1.seller.name', 'GameZone')
        );
});

it('returns 404 for an unknown product slug', function () {
    $this->get('/products/not-a-real-game')->assertNotFound();
});
