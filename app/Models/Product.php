<?php

namespace App\Models;

use Database\Factories\ProductFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $title
 * @property string $slug
 * @property string $description
 * @property string $genre
 * @property string $platform
 * @property Carbon|null $release_date
 * @property int $units_sold
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['title', 'slug', 'description', 'genre', 'platform', 'release_date', 'units_sold'])]
class Product extends Model
{
    /** @use HasFactory<ProductFactory> */
    use HasFactory;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'release_date' => 'date',
            'units_sold' => 'integer',
        ];
    }

    /**
     * The selling offers available for this product.
     *
     * @return HasMany<Offer, $this>
     */
    public function offers(): HasMany
    {
        return $this->hasMany(Offer::class);
    }

    /**
     * The sellers offering this product.
     *
     * @return BelongsToMany<Seller, $this>
     */
    public function sellers(): BelongsToMany
    {
        return $this->belongsToMany(Seller::class, 'offers')
            ->withPivot(['price_cents', 'stock'])
            ->withTimestamps();
    }
}
