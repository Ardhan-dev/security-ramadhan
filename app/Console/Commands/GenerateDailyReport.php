<?php

namespace App\Console\Commands;

use App\Models\TransaksiDanJadwal;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;

#[Signature('report:daily')]
#[Description('Generate laporan harian transaksi dan jadwal')]
class GenerateDailyReport extends Command
{
    protected $description = 'Membuat ringkasan laporan harian';

    public function handle()
    {
        $today = Carbon::today();

        $totalBooking = TransaksiDanJadwal::whereDate('tanggal_masehi', $today)->count();
        $totalDana = TransaksiDanJadwal::whereDate('tanggal_masehi', $today)
            ->where('metode_bayar', 'transfer')
            ->sum('nominal_dana');
        $totalWargaAktif = User::whereIn('role', ['warga', 'admin_keuangan', 'admin_utama', 'security', 'cook'])
            ->whereNull('deleted_at')
            ->count();

        Log::channel('daily')->info('Laporan Harian', [
            'tanggal' => $today->toDateString(),
            'total_booking' => $totalBooking,
            'total_dana_terkumpul' => $totalDana,
            'total_warga_aktif' => $totalWargaAktif,
        ]);

        $this->table(
            ['Metrik', 'Nilai'],
            [
                ['Tanggal', $today->format('d F Y')],
                ['Total Booking', $totalBooking],
                ['Total Dana Terkumpul', 'Rp ' . number_format($totalDana, 0, ',', '.')],
                ['Total Warga Aktif', $totalWargaAktif],
            ]
        );

        $this->info('Laporan harian berhasil di-generate.');

        return Command::SUCCESS;
    }
}
