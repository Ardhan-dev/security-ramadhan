<?php

namespace Database\Factories;

use App\Models\MasterPosSecurity;
use Illuminate\Database\Eloquent\Factories\Factory;

class MasterPosSecurityFactory extends Factory
{
    protected $model = MasterPosSecurity::class;

    public function definition(): array
    {
        return [
            'nama_pos' => fake()->randomElement([
                'Pos Utama', 'Pos Belakang', 'Pos Timur', 'Pos Barat',
                'Pos Utara', 'Pos Selatan', 'Pos Tamu', 'Pos Pool Mobil',
            ]),
            'latitude' => fake()->latitude(-6.8, -6.9),
            'longitude' => fake()->longitude(107.4, 107.6),
            'keterangan_lokasi' => fake()->boolean(50) ? fake()->sentence() : null,
        ];
    }
}
