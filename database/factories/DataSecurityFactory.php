<?php

namespace Database\Factories;

use App\Models\DataSecurity;
use Illuminate\Database\Eloquent\Factories\Factory;

class DataSecurityFactory extends Factory
{
    protected $model = DataSecurity::class;

    public function definition(): array
    {
        return [
            'nama_security' => fake()->name(),
            'no_hp' => fake()->phoneNumber(),
            'is_active' => fake()->boolean(80),
            'catatan_kesehatan_alergi' => fake()->boolean(30) ? fake()->sentence() : null,
        ];
    }
}
