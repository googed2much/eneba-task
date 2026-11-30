<?php

namespace Database\Seeders;

use App\Models\Seller;
use Illuminate\Database\Seeder;

class SellerSeeder extends Seeder
{
    /**
     * The storefronts that sell products on the platform.
     *
     * @var list<array{name: string, website: string}>
     */
    protected array $sellers = [
        ['name' => 'PlayMaster', 'website' => 'https://playmaster.example.com'],
        ['name' => 'GameZone', 'website' => 'https://gamezone.example.com'],
        ['name' => 'PixelPalace', 'website' => 'https://pixelpalace.example.com'],
        ['name' => 'QuestKeep', 'website' => 'https://questkeep.example.com'],
        ['name' => 'NovaGames', 'website' => 'https://novagames.example.com'],
        ['name' => 'ArcadeAvenue', 'website' => 'https://arcadeavenue.example.com'],
        ['name' => 'RetroRift', 'website' => 'https://retrorift.example.com'],
        ['name' => 'TitanTrade', 'website' => 'https://titantrade.example.com'],
    ];

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        foreach ($this->sellers as $seller) {
            Seller::updateOrCreate(['name' => $seller['name']], $seller);
        }
    }
}
