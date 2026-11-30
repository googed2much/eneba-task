<?php

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Offer;
use App\Models\User;

it('renders the checkout page for signed-in users', function () {
    $this->actingAs(User::factory()->create())
        ->get('/checkout')
        ->assertOk();
});

it('redirects guests to login instead of checkout', function () {
    $this->get('/checkout')->assertRedirect(route('login'));
    $this->post('/checkout')->assertRedirect(route('login'));
});

it('simulates checkout for a signed-in user with a non-empty cart', function () {
    $user = User::factory()->create();
    $cart = Cart::factory()->for($user)->create();
    $offer = Offer::factory()->create();
    $product = $offer->product;

    CartItem::factory()->for($cart)->for($offer, 'offer')->create(['quantity' => 2]);

    $unitsBefore = $product->units_sold;

    $this->actingAs($user)
        ->post('/checkout')
        ->assertRedirect(route('checkout.success'));

    // Cart is emptied and the sale is recorded.
    expect($cart->fresh()->items)->toHaveCount(0);
    expect($product->fresh()->units_sold)->toBe($unitsBefore + 2);
});

it('redirects back to the cart when checking out with an empty cart', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post('/checkout')
        ->assertRedirect(route('cart.index'));
});

it('renders the checkout success page for signed-in users', function () {
    $this->actingAs(User::factory()->create())
        ->get('/checkout/success')
        ->assertOk();
});
