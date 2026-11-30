<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    /**
     * The list of genres assigned at random.
     *
     * @var list<string>
     */
    protected array $genres = [
        'Action',
        'Adventure',
        'RPG',
        'Shooter',
        'Sports',
        'Racing',
        'Strategy',
        'Simulation',
        'Puzzle',
        'Fighting',
        'Horror',
        'Platformer',
    ];

    /**
     * The list of platforms assigned at random.
     *
     * @var list<string>
     */
    protected array $platforms = [
        'Nintendo Switch',
        'PlayStation 5',
        'PlayStation 4',
        'Xbox Series X|S',
        'Xbox One',
        'PC',
    ];

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $title = ucfirst(fake()->unique()->word());

        return [
            'title' => $title,
            'slug' => Str::slug($title),
            'description' => fake()->paragraph(),
            'genre' => fake()->randomElement($this->genres),
            'platform' => fake()->randomElement($this->platforms),
            'release_date' => fake()->dateTimeBetween('-5 years', 'now'),
            'units_sold' => fake()->numberBetween(0, 5000),
        ];
    }
}
