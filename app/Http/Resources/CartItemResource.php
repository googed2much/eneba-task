<?php

namespace App\Http\Resources;

use App\Models\CartItem;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin CartItem
 */
class CartItemResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'offer_id' => $this->offer_id,
            'quantity' => $this->quantity,
            'price_cents' => $this->offer->price_cents,
            'stock' => $this->offer->stock,
            'product' => [
                'id' => $this->offer->product->id,
                'title' => $this->offer->product->title,
                'slug' => $this->offer->product->slug,
                'platform' => $this->offer->product->platform,
                'genre' => $this->offer->product->genre,
            ],
            'seller' => SellerResource::make($this->offer->seller),
        ];
    }
}
