<?php

use App\Models\Offer;
use App\Models\Product;
use App\Models\Seller;
use Inertia\Testing\AssertableInertia;

it('lists every available product on the store', function () {
    Product::factory()->count(5)->create();

    $this->get('/store')
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('store')
            ->has('products', 5)
        );
});

it('filters products by title search', function () {
    Product::factory()->create(['title' => 'Elden Ring']);
    Product::factory()->create(['title' => 'Minecraft']);

    $this->get('/store?search=elden')
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->has('products', 1)
            ->where('products.0.title', 'Elden Ring')
        );
});

it('filters products by genre', function () {
    Product::factory()->create(['genre' => 'RPG']);
    Product::factory()->create(['genre' => 'Sports']);

    $this->get('/store?genre=RPG')
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->has('products', 1)
            ->where('products.0.genre', 'RPG')
        );
});

it('filters products by platform', function () {
    Product::factory()->create(['platform' => 'Nintendo Switch']);
    Product::factory()->create(['platform' => 'PC']);

    $this->get('/store?platform=PC')
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->has('products', 1)
            ->where('products.0.platform', 'PC')
        );
});

it('filters products by seller', function () {
    $seller = Seller::factory()->create();
    $offered = Product::factory()->create();
    $other = Product::factory()->create();

    Offer::factory()->for($offered)->for($seller)->create();
    Offer::factory()->for($other)->create();

    $this->get('/store?seller='.$seller->id)
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->has('products', 1)
            ->where('products.0.id', $offered->id)
        );
});

it('filters products by price range', function () {
    $cheap = Product::factory()->create();
    $expensive = Product::factory()->create();

    Offer::factory()->for($cheap)->create(['price_cents' => 1000]);
    Offer::factory()->for($expensive)->create(['price_cents' => 5000]);

    $this->get('/store?max_price=20')
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->has('products', 1)
            ->where('products.0.id', $cheap->id)
        );
});

it('sorts products by best selling', function () {
    Product::factory()->create(['title' => 'Unpopular', 'units_sold' => 1]);
    Product::factory()->create(['title' => 'Popular', 'units_sold' => 1000]);

    $this->get('/store?sort=best_selling')
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->where('products.0.title', 'Popular')
        );
});

it('sorts products by price', function () {
    $cheap = Product::factory()->create();
    $expensive = Product::factory()->create();

    Offer::factory()->for($cheap)->create(['price_cents' => 100]);
    Offer::factory()->for($expensive)->create(['price_cents' => 9000]);

    $this->get('/store?sort=price_asc')
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->where('products.0.id', $cheap->id)
        );
});

it('ignores an unknown sort order', function () {
    Product::factory()->count(2)->create();

    $this->get('/store?sort=;DROP TABLE products')
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page->where('filters.sort', 'title_asc'));
});

it('shares filter options', function () {
    Product::factory()->create(['genre' => 'RPG', 'platform' => 'PC']);

    $this->get('/store')
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->has('options.genres')
            ->has('options.platforms')
            ->has('options.sellers')
        );
});
