<?php

namespace Database\Factories;

use App\Models\SumbanganSukarela;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class SumbanganSukarelaFactory extends Factory
{
    protected $model = SumbanganSukarela::class;

    public function definition(): array
    {
        $jenis = fake()->randomElement(['Uang Tunai', 'Bahan Makanan', 'Minuman', 'Lainnya']);

        return [
            'invoice_code' => strtoupper('SS' . now()->format('md') . '-' . fake()->unique()->bothify('####')),
            'user_id' => User::factory(),
            'jenis_sumbangan' => $jenis,
            'detail_barang_nominal' => $jenis === 'Uang Tunai'
                ? 'Rp ' . fake()->numberBetween(10000, 500000)
                : fake()->numberBetween(1, 20) . ' ' . fake()->randomElement(['bungkus nasi', 'botol air', 'paket sembako']),
            'bukti_transfer_atau_foto' => null,
            'is_verified' => fake()->boolean(60),
        ];
    }
}
