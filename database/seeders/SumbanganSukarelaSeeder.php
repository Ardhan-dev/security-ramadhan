<?php

namespace Database\Seeders;

use App\Models\SumbanganSukarela;
use App\Models\User;
use Illuminate\Database\Seeder;

class SumbanganSukarelaSeeder extends Seeder
{
    public function run(): void
    {
        $warga = User::where('role', 'warga')->get();

        if ($warga->isEmpty()) {
            $warga = User::factory(3)->role('warga')->create();
        }

        $sumbanganData = [
            ['jenis_sumbangan' => 'Uang Tunai', 'detail_barang_nominal' => 'Rp 100.000', 'is_verified' => true],
            ['jenis_sumbangan' => 'Bahan Makanan', 'detail_barang_nominal' => '10 bungkus nasi kotak', 'is_verified' => true],
            ['jenis_sumbangan' => 'Minuman', 'detail_barang_nominal' => '2 dus air mineral', 'is_verified' => false],
            ['jenis_sumbangan' => 'Uang Tunai', 'detail_barang_nominal' => 'Rp 50.000', 'is_verified' => false],
            ['jenis_sumbangan' => 'Lainnya', 'detail_barang_nominal' => '5 kg gula pasir', 'is_verified' => true],
        ];

        foreach ($sumbanganData as $i => $item) {
            $user = $warga->get($i % $warga->count());

            SumbanganSukarela::create([
                'invoice_code' => 'SS27-' . now()->format('md') . '-' . str_pad((string) ($i + 1), 4, '0', STR_PAD_LEFT),
                'user_id' => $user->id,
                'jenis_sumbangan' => $item['jenis_sumbangan'],
                'detail_barang_nominal' => $item['detail_barang_nominal'],
                'is_verified' => $item['is_verified'],
            ]);
        }
    }
}
