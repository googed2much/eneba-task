<?php

namespace App\Http\Resources;

use App\Models\Cart;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Cart
 */
class CartResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $items = $this->items;

        return [
            'items' => CartItemResource::collection($items),
            'total_quantity' => $items->sum('quantity'),
            'subtotal_cents' => $items->sum(
                fn ($item): int => $item->quantity * $item->offer->price_cents,
            ),
        ];
    }
}
