<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            UserSeeder::class,
            DataSecuritySeeder::class,
            MasterPosSecuritySeeder::class,
            PengaturanSistemSeeder::class,
            PengumumanSeeder::class,
            SumbanganSukarelaSeeder::class,
            TransaksiDanJadwalSeeder::class,
        ]);
    }
}
