<?php

use App\Models\Product;
use App\Models\Seller;
use Inertia\Testing\AssertableInertia;

it('renders the homepage with a banner and best sellers', function () {
    Product::factory()->count(3)->create();

    $this->get('/')
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('home')
            ->has('bestSellers')
        );
});

it('orders best sellers by units sold', function () {
    $low = Product::factory()->create(['title' => 'Low', 'units_sold' => 10]);
    $high = Product::factory()->create(['title' => 'High', 'units_sold' => 9999]);
    $mid = Product::factory()->create(['title' => 'Mid', 'units_sold' => 500]);

    Seller::factory()->create();

    $this->get('/')
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->where('bestSellers.0.title', $high->title)
            ->where('bestSellers.1.title', $mid->title)
            ->where('bestSellers.2.title', $low->title)
        );
});

it('limits best sellers to the top eight products', function () {
    Product::factory()->count(12)->create();

    $this->get('/')
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->has('bestSellers', 8)
        );
});
