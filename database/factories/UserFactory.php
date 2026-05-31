<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class UserFactory extends Factory
{
    protected static ?string $password;

    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'email_verified_at' => now(),
            'password' => static::$password ??= Hash::make('password'),
            'remember_token' => Str::random(10),
            'no_hp_whatsapp' => fake()->phoneNumber(),
            'alamat_blok_no' => 'Blok ' . fake()->randomLetter() . ' No. ' . fake()->numberBetween(1, 50),
            'rt_asal' => 'RT ' . str_pad(fake()->numberBetween(1, 15), 2, '0', STR_PAD_LEFT),
            'role' => fake()->randomElement(['warga', 'warga', 'warga', 'admin_utama', 'admin_keuangan', 'security', 'cook']),
            'latitude' => fake()->latitude(-6.8, -6.9),
            'longitude' => fake()->longitude(107.4, 107.6),
            'foto_depan_lokasi' => null,
        ];
    }

    public function unverified(): static
    {
        return $this->state(fn (array $attributes) => [
            'email_verified_at' => null,
        ]);
    }

    public function role(string $role): static
    {
        return $this->state(fn (array $attributes) => ['role' => $role]);
    }
}
