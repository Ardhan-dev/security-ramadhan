<?php

namespace Database\Seeders;

use App\Models\PengaturanSistem;
use Illuminate\Database\Seeder;

class PengaturanSistemSeeder extends Seeder
{
    public function run(): void
    {
        PengaturanSistem::create(['key' => 'nominal_per_porsi', 'value' => '20000', 'keterangan' => 'Harga per porsi makanan untuk 1 satpam']);
        PengaturanSistem::create(['key' => 'nominal_sahur', 'value' => '25000', 'keterangan' => 'Nominal biaya untuk waktu makan sahur']);
        PengaturanSistem::create(['key' => 'nominal_buka', 'value' => '35000', 'keterangan' => 'Nominal biaya untuk waktu makan buka puasa']);
        PengaturanSistem::create(['key' => 'tahun_periode', 'value' => '2027', 'keterangan' => 'Tahun periode ramadhan aktif']);
        PengaturanSistem::create(['key' => 'batas_booking_hari', 'value' => '7', 'keterangan' => 'Maksimal H-7 booking sebelum tanggal']);
        PengaturanSistem::create(['key' => 'no_wa_pengurus', 'value' => '081234567890', 'keterangan' => 'Nomor WhatsApp pengurus untuk notifikasi']);
        PengaturanSistem::create(['key' => 'map_enabled', 'value' => '0', 'keterangan' => 'Aktifkan/nonaktifkan tampilan peta di halaman pos security (1=aktif, 0=nonaktif)']);
        PengaturanSistem::create(['key' => 'tanggal_mulai_ramadhan', 'value' => '2027-02-07', 'keterangan' => 'Tanggal Masehi awal Ramadan (format: YYYY-MM-DD)']);
    }
}
