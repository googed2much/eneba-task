<?php

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Offer;
use App\Models\User;

it('renders the cart page for guests', function () {
    $this->get('/cart')->assertOk();
});

it('renders the cart page for signed-in users', function () {
    $this->actingAs(User::factory()->create())
        ->get('/cart')
        ->assertOk();
});

it('forbids guests from reading a database cart', function () {
    $this->getJson('/cart.json')->assertUnauthorized();
});

it('adds an offer to the signed-in user cart in the database', function () {
    $user = User::factory()->create();
    $offer = Offer::factory()->create();

    $this->actingAs($user)
        ->postJson('/cart/items', ['offer_id' => $offer->id, 'quantity' => 2])
        ->assertOk();

    $cart = Cart::where('user_id', $user->id)->firstOrFail();

    expect($cart->items)->toHaveCount(1);
    $this->assertDatabaseHas('cart_items', [
        'cart_id' => $cart->id,
        'offer_id' => $offer->id,
        'quantity' => 2,
    ]);
});

it('increments quantity when the same offer is added again', function () {
    $user = User::factory()->create();
    $offer = Offer::factory()->create();

    $this->actingAs($user)->postJson('/cart/items', ['offer_id' => $offer->id, 'quantity' => 1]);
    $this->actingAs($user)->postJson('/cart/items', ['offer_id' => $offer->id, 'quantity' => 2]);

    $cart = Cart::where('user_id', $user->id)->firstOrFail();

    expect($cart->items)->toHaveCount(1);
    expect($cart->items->first()->quantity)->toBe(3);
});

it('validates that the offer exists', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->postJson('/cart/items', ['offer_id' => 99999, 'quantity' => 1])
        ->assertUnprocessable()
        ->assertJsonValidationErrors('offer_id');
});

it('validates a positive quantity when adding an item', function () {
    $user = User::factory()->create();
    $offer = Offer::factory()->create();

    $this->actingAs($user)
        ->postJson('/cart/items', ['offer_id' => $offer->id, 'quantity' => 0])
        ->assertUnprocessable()
        ->assertJsonValidationErrors('quantity');
});

it('updates the quantity of a cart item', function () {
    $user = User::factory()->create();
    $cart = Cart::factory()->for($user)->create();
    $item = CartItem::factory()->for($cart)->create(['quantity' => 1]);

    $this->actingAs($user)
        ->patchJson('/cart/items/'.$item->id, ['quantity' => 5])
        ->assertOk();

    expect($item->fresh()->quantity)->toBe(5);
});

it('removes a cart item when quantity is set to zero', function () {
    $user = User::factory()->create();
    $cart = Cart::factory()->for($user)->create();
    $item = CartItem::factory()->for($cart)->create(['quantity' => 3]);

    $this->actingAs($user)
        ->patchJson('/cart/items/'.$item->id, ['quantity' => 0])
        ->assertOk();

    $this->assertModelMissing($item);
});

it('removes a cart item', function () {
    $user = User::factory()->create();
    $cart = Cart::factory()->for($user)->create();
    $item = CartItem::factory()->for($cart)->create();

    $this->actingAs($user)
        ->deleteJson('/cart/items/'.$item->id)
        ->assertOk();

    $this->assertModelMissing($item);
});

it('clears the cart', function () {
    $user = User::factory()->create();
    $cart = Cart::factory()->for($user)->create();
    CartItem::factory()->for($cart)->count(3)->create();

    $this->actingAs($user)->deleteJson('/cart')->assertOk();

    expect($cart->fresh()->items)->toHaveCount(0);
});

it('forbids modifying another users cart item', function () {
    $owner = User::factory()->create();
    $intruder = User::factory()->create();
    $cart = Cart::factory()->for($owner)->create();
    $item = CartItem::factory()->for($cart)->create();

    $this->actingAs($intruder)
        ->patchJson('/cart/items/'.$item->id, ['quantity' => 5])
        ->assertForbidden();

    $this->actingAs($intruder)
        ->deleteJson('/cart/items/'.$item->id)
        ->assertForbidden();
});

it('returns the cart as json with totals', function () {
    $user = User::factory()->create();
    $cart = Cart::factory()->for($user)->create();
    $offer = Offer::factory()->create(['price_cents' => 1000]);
    CartItem::factory()->for($cart)->for($offer, 'offer')->create(['quantity' => 2]);

    $this->actingAs($user)
        ->getJson('/cart.json')
        ->assertOk()
        ->assertJsonPath('total_quantity', 2)
        ->assertJsonPath('subtotal_cents', 2000)
        ->assertJsonPath('items.0.offer_id', $offer->id);
});

it('merges a guest cart into the database on sync', function () {
    $user = User::factory()->create();
    $offer = Offer::factory()->create();

    $this->actingAs($user)
        ->postJson('/cart/sync', ['items' => [['offer_id' => $offer->id, 'quantity' => 4]]])
        ->assertOk();

    $cart = Cart::where('user_id', $user->id)->firstOrFail();

    expect($cart->items->first()->quantity)->toBe(4);
});
