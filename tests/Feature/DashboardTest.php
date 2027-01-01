<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

uses(Illuminate\Foundation\Testing\RefreshDatabase::class);

test('guests are redirected to the login page', function () {
    $response = $this->get(route('dashboard', absolute: false));
    $response->assertRedirect(route('login', absolute: false));
});

test('users with verified email addresses can visit the dashboard', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->get(route('dashboard', absolute: false))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('Dashboard', false));
});

test('users with unverified email addresses are redirected to the verification notice', function () {
    $user = User::factory()->unverified()->create();

    $this->actingAs($user)
        ->get(route('dashboard', absolute: false))
        ->assertRedirectToRoute('verification.notice');
});
