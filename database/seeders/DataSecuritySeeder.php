<?php

namespace Database\Seeders;

use App\Models\DataSecurity;
use Illuminate\Database\Seeder;

class DataSecuritySeeder extends Seeder
{
    public function run(): void
    {
        DataSecurity::create(['nama_security' => 'Supardi', 'no_hp' => '081234567890', 'is_active' => true, 'catatan_kesehatan_alergi' => null]);
        DataSecurity::create(['nama_security' => 'Bambang', 'no_hp' => '081234567891', 'is_active' => true, 'catatan_kesehatan_alergi' => 'Asma ringan']);
        DataSecurity::create(['nama_security' => 'Agus', 'no_hp' => '081234567892', 'is_active' => true, 'catatan_kesehatan_alergi' => null]);
        DataSecurity::create(['nama_security' => 'Dedi', 'no_hp' => '081234567893', 'is_active' => false, 'catatan_kesehatan_alergi' => 'Alergi seafood']);
        DataSecurity::create(['nama_security' => 'Ujang', 'no_hp' => '081234567894', 'is_active' => true, 'catatan_kesehatan_alergi' => null]);
    }
}
