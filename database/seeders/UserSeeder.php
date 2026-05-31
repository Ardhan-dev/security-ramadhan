<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Akun Super Admin (Ketua RT)
        User::create([
            'name' => 'Pak RT Heru',
            'email' => 'rt@gmail.com',
            'password' => Hash::make('password'),
            'no_hp_whatsapp' => '081234567890',
            'alamat_blok_no' => 'Blok D No. 20',
            'rt_asal' => 'RT 03',
            'role' => 'admin_utama',
        ]);

        // 2. Akun Admin Keuangan (Bendahara)
        User::create([
            'name' => 'Bu Bendahara Ani',
            'email' => 'bendahara@gmail.com',
            'password' => Hash::make('password'),
            'no_hp_whatsapp' => '081234567891',
            'alamat_blok_no' => 'Blok B No. 05',
            'rt_asal' => 'RT 02',
            'role' => 'admin_keuangan',
        ]);

        // 3. Akun Atasan Satpam (Danru / Security Supervisor)
        User::create([
            'name' => 'Danru Supardi',
            'email' => 'security@gmail.com',
            'password' => Hash::make('password'),
            'no_hp_whatsapp' => '081234567892',
            'alamat_blok_no' => 'Pos Utama Jaga',
            'rt_asal' => 'Luar Perumahan',
            'role' => 'security',
            'latitude' => '-6.8436', // Contoh koordinat Pos Utama Padalarang
            'longitude' => '107.4972',
        ]);

        // 4. Akun Tim Konsumsi (Cook / Vendor Yayasan)
        User::create([
            'name' => 'Dapur Yayasan Amanah',
            'email' => 'cook@gmail.com',
            'password' => Hash::make('password'),
            'no_hp_whatsapp' => '081234567893',
            'alamat_blok_no' => 'Gedung Sosial Blok F',
            'rt_asal' => 'Luar Perumahan',
            'role' => 'cook',
            'latitude' => '-6.8450', // Contoh koordinat Dapur
            'longitude' => '107.4990',
        ]);

        // 5. Akun Warga Biasa (User)
        User::create([
            'name' => 'Pak Ahmad',
            'email' => 'warga@gmail.com',
            'password' => Hash::make('password'),
            'no_hp_whatsapp' => '081234567894',
            'alamat_blok_no' => 'Blok C No. 12',
            'rt_asal' => 'RT 03',
            'role' => 'warga',
            'latitude' => '-6.8462', // Koordinat rumah warga
            'longitude' => '107.4955',
        ]);
    }
}