<?php

namespace Database\Seeders;

use App\Models\DataSecurity;
use App\Models\MasterPosSecurity;
use App\Models\TransaksiDanJadwal;
use App\Models\User;
use Illuminate\Database\Seeder;

class TransaksiDanJadwalSeeder extends Seeder
{
    public function run(): void
    {
        $warga = User::where('role', 'warga')->first() ?? User::factory()->role('warga')->create();
        $adminKeuangan = User::where('role', 'admin_keuangan')->first() ?? User::factory()->role('admin_keuangan')->create();
        $security = DataSecurity::first() ?? DataSecurity::factory()->create();
        $pos = MasterPosSecurity::first() ?? MasterPosSecurity::factory()->create();

        $transaksiData = [
            [
                'tanggal_masehi' => now()->addDays(1)->format('Y-m-d'),
                'waktu_makan' => 'sahur',
                'nominal_dana' => 25000,
                'metode_bayar' => 'instant',
                'status_booking' => 'lunas',
                'status_logistik' => 'proses_dapur',
                'dikonfirmasi_oleh' => $adminKeuangan->id,
            ],
            [
                'tanggal_masehi' => now()->addDays(1)->format('Y-m-d'),
                'waktu_makan' => 'buka_puasa',
                'nominal_dana' => 35000,
                'metode_bayar' => 'instant',
                'status_booking' => 'lunas',
                'status_logistik' => 'siap_antar',
                'dikonfirmasi_oleh' => $adminKeuangan->id,
                'petugas_lapangan' => $security->id,
            ],
            [
                'tanggal_masehi' => now()->addDays(2)->format('Y-m-d'),
                'waktu_makan' => 'buka_puasa',
                'nominal_dana' => 35000,
                'metode_bayar' => 'komitmen',
                'status_booking' => 'reserved',
                'alasan_komitmen' => 'Akan transfer minggu depan',
                'booking_expired_at' => now()->addDay(),
            ],
            [
                'tanggal_masehi' => now()->addDays(3)->format('Y-m-d'),
                'waktu_makan' => 'sahur',
                'nominal_dana' => 25000,
                'metode_bayar' => 'instant',
                'status_booking' => 'pending',
                'booking_expired_at' => now()->addMinutes(30),
            ],
            [
                'tanggal_masehi' => now()->addDays(5)->format('Y-m-d'),
                'waktu_makan' => 'buka_puasa',
                'nominal_dana' => 35000,
                'metode_bayar' => 'instant',
                'status_booking' => 'dibatalkan',
            ],
        ];

        foreach ($transaksiData as $i => $item) {
            $item['user_id'] = $warga->id;
            $item['invoice_code'] = 'SR27-' . now()->format('md') . '-' . str_pad((string) ($i + 1), 4, '0', STR_PAD_LEFT);
            $item['hari_ramadhan'] = $i + 1;
            $item['tahun_periode'] = '2027';
            $item['lokasi_id'] = $pos->id;

            TransaksiDanJadwal::create($item);
        }
    }
}
