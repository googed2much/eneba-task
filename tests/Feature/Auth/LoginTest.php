<?php

use App\Models\User;
use Illuminate\Support\Facades\Hash;

it('renders the login page', function () {
    $this->get('/login')->assertOk();
});

it('logs in a registered user with email and password', function () {
    User::factory()->create([
        'email' => 'ada@example.com',
        'password' => Hash::make('password123'),
    ]);

    $this->post('/login', [
        'email' => 'ada@example.com',
        'password' => 'password123',
    ])->assertRedirect(route('home'));

    $this->assertAuthenticated();
});

it('rejects invalid credentials', function () {
    User::factory()->create([
        'email' => 'ada@example.com',
        'password' => Hash::make('password123'),
    ]);

    $this->post('/login', [
        'email' => 'ada@example.com',
        'password' => 'wrong-password',
    ])->assertSessionHasErrors('email');

    $this->assertGuest();
});

it('requires an email and password', function () {
    $this->post('/login', [])->assertSessionHasErrors(['email', 'password']);
});

it('logs the user out', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post('/logout')
        ->assertRedirect(route('home'));

    $this->assertGuest();
});

it('redirects guests away from checkout to login', function () {
    $this->get('/checkout')->assertRedirect(route('login'));
});
