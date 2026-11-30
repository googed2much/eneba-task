<?php

namespace App\Http\Resources;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Product
 */
class ProductResource extends JsonResource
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
            'title' => $this->title,
            'slug' => $this->slug,
            'description' => $this->description,
            'genre' => $this->genre,
            'platform' => $this->platform,
            'release_date' => $this->release_date?->toDateString(),
            'units_sold' => $this->units_sold,
            'offers' => OfferResource::collection($this->whenLoaded('offers')),
            'price_from_cents' => $this->whenLoaded(
                'offers',
                fn (): ?int => $this->offers->min('price_cents'),
            ),
            'seller_count' => $this->whenLoaded(
                'offers',
                fn (): int => $this->offers->pluck('seller_id')->unique()->count(),
            ),
        ];
    }
}
