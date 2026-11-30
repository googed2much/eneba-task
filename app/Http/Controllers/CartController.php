<?php

namespace App\Http\Controllers;

use App\Http\Resources\CartResource;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Offer;
use App\Models\User;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    /**
     * Display the cart page.
     */
    public function index(): Response
    {
        return Inertia::render('cart');
    }

    /**
     * Return the authenticated user's cart as JSON.
     */
    public function show(Request $request): JsonResponse
    {
        return response()->json(CartResource::make($this->currentCart($request)));
    }

    /**
     * Add an offer to the authenticated user's cart.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'offer_id' => ['required', 'integer', 'exists:offers,id'],
            'quantity' => ['required', 'integer', 'min:1', 'max:99'],
        ]);

        $offer = Offer::query()->whereKey($validated['offer_id'])->firstOrFail();
        $cart = $this->currentCart($request);

        $item = $cart->items()->where('offer_id', $offer->id)->first();

        if ($item !== null) {
            $item->update(['quantity' => min(99, $item->quantity + $validated['quantity'])]);
        } else {
            $cart->items()->create([
                'offer_id' => $offer->id,
                'quantity' => $validated['quantity'],
            ]);
        }

        return response()->json(CartResource::make($this->currentCart($request)));
    }

    /**
     * Update the quantity of a cart item; a quantity of zero removes it.
     */
    public function update(Request $request, CartItem $cartItem): JsonResponse
    {
        Gate::authorize('update', $cartItem);

        $validated = $request->validate([
            'quantity' => ['required', 'integer', 'min:0', 'max:99'],
        ]);

        if ($validated['quantity'] === 0) {
            $cartItem->delete();
        } else {
            $cartItem->update(['quantity' => $validated['quantity']]);
        }

        return response()->json(CartResource::make($this->currentCart($request)));
    }

    /**
     * Remove a cart item.
     */
    public function destroy(Request $request, CartItem $cartItem): JsonResponse
    {
        Gate::authorize('delete', $cartItem);

        $cartItem->delete();

        return response()->json(CartResource::make($this->currentCart($request)));
    }

    /**
     * Remove every item from the authenticated user's cart.
     */
    public function clear(Request $request): JsonResponse
    {
        $cart = $this->currentCart($request);
        $cart->items()->delete();

        return response()->json(CartResource::make($this->currentCart($request)));
    }

    /**
     * Merge externally tracked items (e.g. a guest cart) into the user's cart.
     */
    public function sync(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'items' => ['present', 'array'],
            'items.*.offer_id' => ['required', 'integer', 'exists:offers,id'],
            'items.*.quantity' => ['required', 'integer', 'min:1', 'max:99'],
        ]);

        $cart = $this->currentCart($request);

        foreach ($validated['items'] as $incoming) {
            $item = $cart->items()->where('offer_id', $incoming['offer_id'])->first();

            if ($item !== null) {
                $item->update(['quantity' => min(99, $item->quantity + $incoming['quantity'])]);
            } else {
                $cart->items()->create([
                    'offer_id' => $incoming['offer_id'],
                    'quantity' => $incoming['quantity'],
                ]);
            }
        }

        return response()->json(CartResource::make($this->currentCart($request)));
    }

    /**
     * Resolve (creating if necessary) the cart for a user and eager-load items.
     */
    protected function currentCart(Request $request): Cart
    {
        $user = $request->user();

        if (! $user instanceof User) {
            throw new AuthenticationException;
        }

        $cart = Cart::firstOrCreate(['user_id' => $user->id]);
        $cart->load(['items.offer.product', 'items.offer.seller']);

        return $cart;
    }
}
