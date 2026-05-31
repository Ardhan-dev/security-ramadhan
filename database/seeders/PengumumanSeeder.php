<?php

namespace Database\Seeders;

use App\Models\Pengumuman;
use App\Models\User;
use Illuminate\Database\Seeder;

class PengumumanSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::where('role', 'admin_utama')->first() ?? User::factory()->role('admin_utama')->create();

        Pengumuman::create([
            'user_id' => $admin->id,
            'judul' => 'Pembukaan Program Keamanan Ramadan 2027',
            'isi_pengumuman' => "Assalamu'alaikum Wr. Wb.\n\nDengan ini kami umumkan bahwa program Keamanan Ramadan 2027 resmi dimulai. Silakan warga yang ingin berpartisipasi untuk melakukan pendaftaran melalui aplikasi.\n\nTerima kasih.",
            'is_active' => true,
        ]);

        Pengumuman::create([
            'user_id' => $admin->id,
            'judul' => 'Jadwal Pengambilan Makanan',
            'isi_pengumuman' => "Diberitahukan kepada seluruh warga:\n\n- Makanan dapat diambil di pos security terdekat\n- Waktu pengambilan sahur: pukul 03.00 - 04.30\n- Waktu pengambilan buka: pukul 17.00 - 18.30\n\nHarap tepat waktu.",
            'is_active' => true,
        ]);

        Pengumuman::create([
            'user_id' => $admin->id,
            'judul' => 'Donasi Sukarela',
            'isi_pengumuman' => "Program donasi sukarela untuk dapur umum masih dibuka. Warga yang ingin menyumbangkan makanan atau dana dapat melapor melalui aplikasi.\n\nDonasi akan disalurkan untuk warga yang membutuhkan.\n\nJazakumullah khairan.",
            'is_active' => false,
        ]);
    }
}
