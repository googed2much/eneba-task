<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\Seller;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    /**
     * The baked-in video game catalog.
     *
     * @var list<array{title: string, description: string, genre: string, platform: string, release_date: string, units_sold: int, base_price_cents: int}>
     */
    protected array $products = [
        [
            'title' => 'The Legend of Zelda: Tears of the Kingdom',
            'description' => 'Link awakens in Hyrule once more to rescue Princess Zelda. With new abilities to build, fuse, and fly, explore a shattered sky and a mysterious underground in this epic sequel.',
            'genre' => 'Adventure',
            'platform' => 'Nintendo Switch',
            'release_date' => '2023-05-12',
            'units_sold' => 4300,
            'base_price_cents' => 5999,
        ],
        [
            'title' => 'God of War Ragnarök',
            'description' => 'Kratos and his son Atreus journey through the Nine Realms to stop Fimbulwinter. Face mythological beasts and choose how the saga ends in this acclaimed action-adventure.',
            'genre' => 'Adventure',
            'platform' => 'PlayStation 5',
            'release_date' => '2022-11-09',
            'units_sold' => 4100,
            'base_price_cents' => 5999,
        ],
        [
            'title' => 'Elden Ring',
            'description' => 'Rise, Tarnished, and explore the vast, mysterious Lands Between. Crafted by FromSoftware and George R. R. Martin, this open-world action RPG rewards exploration and skill.',
            'genre' => 'RPG',
            'platform' => 'PC',
            'release_date' => '2022-02-25',
            'units_sold' => 4800,
            'base_price_cents' => 4999,
        ],
        [
            'title' => 'Hogwarts Legacy',
            'description' => 'Live as a student in the 1800s wizarding world. Attend classes, brew potions, cast spells, and uncover ancient secrets threatening the magical world.',
            'genre' => 'RPG',
            'platform' => 'PlayStation 5',
            'release_date' => '2023-02-10',
            'units_sold' => 3500,
            'base_price_cents' => 3999,
        ],
        [
            'title' => "Marvel's Spider-Man 2",
            'description' => 'Swing through New York as both Peter Parker and Miles Morales. Fight villains like Venom in a massive open city of Marvel heroes.',
            'genre' => 'Action',
            'platform' => 'PlayStation 5',
            'release_date' => '2023-10-20',
            'units_sold' => 3700,
            'base_price_cents' => 5999,
        ],
        [
            'title' => 'Super Mario Bros. Wonder',
            'description' => 'Mario, Luigi, Peach, and Toad explore a colorful world where a mysterious Wonder Flower transforms everything around you. A fresh 2D adventure.',
            'genre' => 'Platformer',
            'platform' => 'Nintendo Switch',
            'release_date' => '2023-10-20',
            'units_sold' => 2000,
            'base_price_cents' => 4999,
        ],
        [
            'title' => "Baldur's Gate 3",
            'description' => 'Gather your party and defy an ancient evil in this deep, story-rich RPG powered by Dungeons & Dragons. Every choice shapes a tale worth telling.',
            'genre' => 'RPG',
            'platform' => 'PC',
            'release_date' => '2023-08-03',
            'units_sold' => 4600,
            'base_price_cents' => 4999,
        ],
        [
            'title' => 'Final Fantasy XVI',
            'description' => 'In a land ravaged by fire, a king seeks revenge against a dark cult. Experience dramatic summons, relentless combat, and a sweeping saga.',
            'genre' => 'RPG',
            'platform' => 'PlayStation 5',
            'release_date' => '2023-06-22',
            'units_sold' => 3300,
            'base_price_cents' => 5999,
        ],
        [
            'title' => 'Starfield',
            'description' => 'Explore a vast universe in this open-world RPG from Bethesda Game Studios. Build ships, chart planets, and uncover secrets among the stars.',
            'genre' => 'RPG',
            'platform' => 'Xbox Series X|S',
            'release_date' => '2023-09-06',
            'units_sold' => 3100,
            'base_price_cents' => 4999,
        ],
        [
            'title' => 'Diablo IV',
            'description' => 'Vanquish demons in Sanctuary. Choose a class, delve into dark dungeons, and shape your destiny in this dark fantasy action RPG.',
            'genre' => 'RPG',
            'platform' => 'PC',
            'release_date' => '2023-06-06',
            'units_sold' => 2700,
            'base_price_cents' => 4999,
        ],
        [
            'title' => 'Cyberpunk 2077',
            'description' => 'Become V, a mercenary in Night City. Customize your body, weapons, and cyberware in a vast, immersive open world of the year 2077.',
            'genre' => 'RPG',
            'platform' => 'PC',
            'release_date' => '2020-12-10',
            'units_sold' => 3900,
            'base_price_cents' => 2999,
        ],
        [
            'title' => 'EA Sports FC 24',
            'description' => 'Experience realistic football with hundreds of licensed teams. Build your squad, manage your club, and compete in global tournaments.',
            'genre' => 'Sports',
            'platform' => 'PC',
            'release_date' => '2023-09-29',
            'units_sold' => 2900,
            'base_price_cents' => 4999,
        ],
        [
            'title' => 'Mortal Kombat 1',
            'description' => 'A new era begins. Assemble a team of deadly fighters, master brutal fatalities, and rewrite destiny in this visceral arena fighter.',
            'genre' => 'Fighting',
            'platform' => 'PlayStation 5',
            'release_date' => '2023-09-19',
            'units_sold' => 2500,
            'base_price_cents' => 5999,
        ],
        [
            'title' => 'Forza Horizon 5',
            'description' => 'Race across the stunning open world of Mexico. Drive hundreds of real cars in dynamic weather at a festival of speed and culture.',
            'genre' => 'Racing',
            'platform' => 'Xbox Series X|S',
            'release_date' => '2021-11-09',
            'units_sold' => 2300,
            'base_price_cents' => 4999,
        ],
        [
            'title' => 'Gran Turismo 7',
            'description' => 'The ultimate driving simulator. Hundreds of real cars, realistic physics, and exquisite tracks from around the world await.',
            'genre' => 'Racing',
            'platform' => 'PlayStation 5',
            'release_date' => '2022-03-04',
            'units_sold' => 2100,
            'base_price_cents' => 5999,
        ],
        [
            'title' => 'Hades',
            'description' => 'Defy the god of the dead as you hack and slash out of the Underworld in this roguelike dungeon crawler with rich storytelling.',
            'genre' => 'Action',
            'platform' => 'Nintendo Switch',
            'release_date' => '2020-09-17',
            'units_sold' => 1800,
            'base_price_cents' => 2499,
        ],
        [
            'title' => 'Animal Crossing: New Horizons',
            'description' => 'Escape to a deserted island and create your own paradise. Craft, fish, decorate, and make friends in a cozy community simulation.',
            'genre' => 'Simulation',
            'platform' => 'Nintendo Switch',
            'release_date' => '2020-03-20',
            'units_sold' => 1600,
            'base_price_cents' => 5999,
        ],
        [
            'title' => 'Minecraft',
            'description' => 'Build anything you can imagine in a blocky, infinite world. Survive, explore, and create with friends in this timeless sandbox adventure.',
            'genre' => 'Sandbox',
            'platform' => 'PC',
            'release_date' => '2011-11-18',
            'units_sold' => 5200,
            'base_price_cents' => 2999,
        ],
        [
            'title' => 'Stardew Valley',
            'description' => 'Inherit a run-down farm and build it up. Fish, farm, mine, and befriend townsfolk in a charming life simulation.',
            'genre' => 'Simulation',
            'platform' => 'PC',
            'release_date' => '2016-02-26',
            'units_sold' => 1400,
            'base_price_cents' => 1499,
        ],
        [
            'title' => 'The Witcher 3: Wild Hunt',
            'description' => 'Geralt of Rivia hunts a child of prophecy across a living open world. Make hard choices in this award-winning fantasy RPG.',
            'genre' => 'RPG',
            'platform' => 'PC',
            'release_date' => '2015-05-19',
            'units_sold' => 1200,
            'base_price_cents' => 2999,
        ],
    ];

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $sellers = Seller::all()->values();

        if ($sellers->isEmpty()) {
            $this->call(SellerSeeder::class);
            $sellers = Seller::all()->values();
        }

        foreach ($this->products as $index => $data) {
            $basePriceCents = $data['base_price_cents'];
            unset($data['base_price_cents']);

            $product = Product::updateOrCreate(
                ['slug' => Str::slug($data['title'])],
                [...$data, 'slug' => Str::slug($data['title'])],
            );

            // Reset offers so re-seeding stays deterministic.
            $product->offers()->delete();

            // Every product is offered by multiple sellers with varied pricing.
            foreach (range(0, 2) as $offset) {
                $seller = $sellers[($index + $offset) % $sellers->count()];
                $priceAdjustment = [-150, 0, 199, -99][$offset % 4];

                $product->offers()->create([
                    'seller_id' => $seller->id,
                    'price_cents' => max(999, $basePriceCents + $priceAdjustment + $offset * 50),
                    'stock' => 20 + (($index * 7 + $offset * 13) % 80),
                ]);
            }
        }
    }
}
