<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\User;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    /**
     * Display the checkout page.
     */
    public function show(): Response
    {
        return Inertia::render('checkout');
    }

    /**
     * Simulate placing an order for everything in the user's cart.
     */
    public function store(Request $request): RedirectResponse
    {
        $user = $request->user();

        if (! $user instanceof User) {
            throw new AuthenticationException;
        }

        $cart = Cart::firstOrCreate(['user_id' => $user->id]);
        $cart->load(['items.offer.product']);

        if ($cart->items->isEmpty()) {
            return redirect()->route('cart.index')->with('error', 'Your cart is empty.');
        }

        DB::transaction(function () use ($cart): void {
            foreach ($cart->items as $item) {
                // Simulated checkout: record the sale; no payment is taken.
                $item->offer->product->increment('units_sold', $item->quantity);
            }

            $cart->items()->delete();
        });

        return redirect()->route('checkout.success');
    }

    /**
     * Display the checkout confirmation page.
     */
    public function success(): Response
    {
        return Inertia::render('checkout/success');
    }
}
