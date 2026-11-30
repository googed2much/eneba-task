<?php

use App\Models\User;

it('renders the registration page', function () {
    $this->get('/register')->assertOk();
});

it('registers a new user with email and password', function () {
    $response = $this->post('/register', [
        'name' => 'Ada Lovelace',
        'email' => 'ada@example.com',
        'password' => 'password123',
        'password_confirmation' => 'password123',
    ]);

    $response->assertRedirect(route('home'));

    $this->assertDatabaseHas('users', [
        'name' => 'Ada Lovelace',
        'email' => 'ada@example.com',
    ]);

    $this->assertAuthenticated();
});

it('stores the password hashed', function () {
    $this->post('/register', [
        'name' => 'Ada',
        'email' => 'ada@example.com',
        'password' => 'password123',
        'password_confirmation' => 'password123',
    ]);

    $user = User::where('email', 'ada@example.com')->firstOrFail();

    expect($user->password)->not->toBe('password123');
    expect(password_verify('password123', $user->password))->toBeTrue();
});

it('requires a name, email, and password', function () {
    $this->post('/register', [])
        ->assertSessionHasErrors(['name', 'email', 'password']);

    $this->assertGuest();
});

it('requires the password to be confirmed', function () {
    $this->post('/register', [
        'name' => 'Ada',
        'email' => 'ada@example.com',
        'password' => 'password123',
        'password_confirmation' => 'different',
    ])->assertSessionHasErrors('password');
});

it('rejects an invalid email address', function () {
    $this->post('/register', [
        'name' => 'Ada',
        'email' => 'not-an-email',
        'password' => 'password123',
        'password_confirmation' => 'password123',
    ])->assertSessionHasErrors('email');
});

it('rejects an email that is already registered', function () {
    User::factory()->create(['email' => 'ada@example.com']);

    $this->post('/register', [
        'name' => 'Ada',
        'email' => 'ada@example.com',
        'password' => 'password123',
        'password_confirmation' => 'password123',
    ])->assertSessionHasErrors('email');
});
