<?php

namespace App\Http\Controllers;

use App\Models\SumbanganSukarela;
use App\Models\TransaksiDanJadwal;
use App\Models\User;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $stats = [];

        if ($user->role === 'admin_utama') {
            $stats = [
                'total_users' => User::count(),
                'total_transaksi' => TransaksiDanJadwal::count(),
                'pending_verifikasi' => TransaksiDanJadwal::where('status_booking', 'pending')->count(),
                'lunas' => TransaksiDanJadwal::where('status_booking', 'lunas')->count(),
                'total_dana' => TransaksiDanJadwal::where('status_booking', 'lunas')->sum('nominal_dana'),
                'reserved' => TransaksiDanJadwal::where('status_booking', 'reserved')->count(),
            ];
        } elseif ($user->role === 'admin_keuangan') {
            $stats = [
                'pending_verifikasi' => TransaksiDanJadwal::where('status_booking', 'pending')->count(),
                'lunas' => TransaksiDanJadwal::where('status_booking', 'lunas')->count(),
                'total_dana' => TransaksiDanJadwal::where('status_booking', 'lunas')->sum('nominal_dana'),
                'total_sumbangan' => SumbanganSukarela::count(),
            ];
        } elseif ($user->role === 'security') {
            $stats = [
                'hari_ini' => TransaksiDanJadwal::whereDate('tanggal_masehi', today())->count(),
                'menunggu_konfirmasi' => TransaksiDanJadwal::whereDate('tanggal_masehi', today())
                    ->whereNull('waktu_diterima_di_pos')->count(),
                'sudah_diterima' => TransaksiDanJadwal::whereDate('tanggal_masehi', today())
                    ->whereNotNull('waktu_diterima_di_pos')->count(),
            ];
        } elseif ($user->role === 'cook') {
            $stats = [
                'hari_ini' => TransaksiDanJadwal::whereDate('tanggal_masehi', today())->count(),
                'proses_dapur' => TransaksiDanJadwal::whereDate('tanggal_masehi', today())
                    ->where('status_logistik', 'proses_dapur')->count(),
                'siap_antar' => TransaksiDanJadwal::whereDate('tanggal_masehi', today())
                    ->where('status_logistik', 'siap_antar')->count(),
                'dalam_perjalanan' => TransaksiDanJadwal::whereDate('tanggal_masehi', today())
                    ->where('status_logistik', 'dalam_perjalanan')->count(),
            ];
        } elseif ($user->role === 'warga') {
            $stats = [
                'transaksi_saya' => TransaksiDanJadwal::where('user_id', $user->id)->count(),
                'pending' => TransaksiDanJadwal::where('user_id', $user->id)
                    ->whereIn('status_booking', ['pending', 'reserved'])->count(),
                'lunas' => TransaksiDanJadwal::where('user_id', $user->id)
                    ->where('status_booking', 'lunas')->count(),
            ];
        }

        return inertia('Dashboard', [
            'stats' => $stats,
            'role' => $user->role,
        ]);
    }
}
