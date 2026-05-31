<?php

namespace Database\Seeders;

use App\Models\MasterPosSecurity;
use Illuminate\Database\Seeder;

class MasterPosSecuritySeeder extends Seeder
{
    public function run(): void
    {
        MasterPosSecurity::create(['nama_pos' => 'Pos Utama', 'latitude' => '-6.8436', 'longitude' => '107.4972', 'keterangan_lokasi' => 'Pintu masuk utama perumahan']);
        MasterPosSecurity::create(['nama_pos' => 'Pos Belakang', 'latitude' => '-6.8460', 'longitude' => '107.4990', 'keterangan_lokasi' => 'Pintu keluar belakang']);
        MasterPosSecurity::create(['nama_pos' => 'Pos Timur', 'latitude' => '-6.8445', 'longitude' => '107.5010', 'keterangan_lokasi' => 'Gerbang timur dekat taman']);
        MasterPosSecurity::create(['nama_pos' => 'Pos Barat', 'latitude' => '-6.8450', 'longitude' => '107.4950', 'keterangan_lokasi' => 'Akses jalan alternatif']);
        MasterPosSecurity::create(['nama_pos' => 'Pos Tamu', 'latitude' => '-6.8430', 'longitude' => '107.4960', 'keterangan_lokasi' => 'Pos penerimaan tamu']);
    }
}
