<?php

namespace App\Http\Controllers;

use App\Helpers\RamadhanHelper;
use App\Models\TransaksiDanJadwal;
use App\Models\AuditLog;
use App\Models\MasterPosSecurity;
use App\Models\PengaturanSistem;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class LogistikController extends Controller
{
    public function dashboard(Request $request)
    {
        $user = $request->user();
        $tahun = PengaturanSistem::getValue('tahun_periode', '2027');

        $today = today();
        $hariRamadhan = $request->input('hari', null);

        $query = TransaksiDanJadwal::with(['user', 'lokasiPos'])
            ->where('tahun_periode', $tahun)
            ->whereIn('status_booking', ['lunas', 'reserved']);

        if ($hariRamadhan) {
            $query->where('hari_ramadhan', $hariRamadhan);
        } else {
            $query->whereDate('tanggal_masehi', $today);
        }

        $items = $query->orderBy('waktu_makan')->orderBy('lokasi_id')->get();

        $posList = MasterPosSecurity::orderBy('nama_pos')->get(['id', 'nama_pos']);
        $activeSecurity = RamadhanHelper::getActiveSecurityList();
        $anggaranPerSlot = RamadhanHelper::calculateAnggaranPerSlot();
        $jumlahPorsi = RamadhanHelper::countActiveSecurity();

        return inertia('Logistik/Dashboard', [
            'items' => $items,
            'posList' => $posList,
            'activeSecurity' => $activeSecurity,
            'anggaranPerSlot' => $anggaranPerSlot,
            'jumlahPorsi' => $jumlahPorsi,
            'role' => $user->role,
            'today' => $today->format('Y-m-d'),
            'hariRamadhan' => $hariRamadhan,
        ]);
    }

    public function kalender(Request $request)
    {
        $tahun = PengaturanSistem::getValue('tahun_periode', '2027');
        $role = $request->user()->role;

        $bookings = TransaksiDanJadwal::with(['user:id,name', 'lokasiPos:id,nama_pos,keterangan_lokasi'])
            ->where('tahun_periode', $tahun)
            ->whereIn('status_booking', ['lunas', 'reserved', 'pending'])
            ->get();

        $bookedMap = [];
        foreach ($bookings as $b) {
            $key = $b->hari_ramadhan . '_' . $b->waktu_makan;
            $bookedMap[$key] = [
                'id' => $b->id,
                'invoice_code' => $b->invoice_code,
                'user_name' => $b->user?->name,
                'nominal_dana' => (int) $b->nominal_dana,
                'status_booking' => $b->status_booking,
                'status_logistik' => $b->status_logistik,
                'waktu_makan' => $b->waktu_makan,
                'lokasi_id' => $b->lokasi_id,
                'nama_pos' => $b->lokasiPos?->nama_pos,
                'keterangan_lokasi' => $b->lokasiPos?->keterangan_lokasi,
            ];
        }

        $startDate = Carbon::parse(PengaturanSistem::getValue('tanggal_mulai_ramadhan', '2027-02-07'));
        $dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        $monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

        $days = [];
        for ($hari = 1; $hari <= 30; $hari++) {
            $date = $startDate->copy()->addDays($hari - 1);
            $tanggal = $date->day . ' ' . $monthNames[$date->month - 1] . ' ' . $date->year;
            $hariName = $dayNames[$date->dayOfWeek];

            $sahurKey = $hari . '_sahur';
            $bukaKey = $hari . '_buka_puasa';
            $days[] = [
                'hari_ramadhan' => $hari,
                'tanggal' => $tanggal,
                'hari_name' => $hariName,
                'sahur' => $bookedMap[$sahurKey] ?? null,
                'buka_puasa' => $bookedMap[$bukaKey] ?? null,
                'is_booked' => isset($bookedMap[$sahurKey]) || isset($bookedMap[$bukaKey]),
            ];
        }

        $anggaranPerSlot = RamadhanHelper::calculateAnggaranPerSlot();
        $jumlahPorsi = RamadhanHelper::countActiveSecurity();

        return inertia('Logistik/Kalender', [
            'days' => $days,
            'tahunPeriode' => $tahun,
            'anggaranPerSlot' => $anggaranPerSlot,
            'jumlahPorsi' => $jumlahPorsi,
            'role' => $role,
        ]);
    }

    public function cookSiapkan(Request $request, TransaksiDanJadwal $transaksi)
    {
        $before = $transaksi->toArray();
        $transaksi->update([
            'status_logistik' => 'siap_antar',
        ]);

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'logistik_siap_antar',
            'target_tabel' => 'transaksi_dan_jadwal',
            'target_id' => $transaksi->id,
            'data_sebelumnya' => $before,
            'data_sesudahnya' => $transaksi->refresh()->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return back()->with('success', "{$transaksi->invoice_code} siap diantar.");
    }

    public function satpamTerima(Request $request, TransaksiDanJadwal $transaksi)
    {
        $before = $transaksi->toArray();
        $transaksi->update([
            'status_logistik' => 'diterima_di_pos',
            'dikonfirmasi_oleh' => Auth::id(),
            'waktu_diterima_di_pos' => now(),
        ]);

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'logistik_diterima',
            'target_tabel' => 'transaksi_dan_jadwal',
            'target_id' => $transaksi->id,
            'data_sebelumnya' => $before,
            'data_sesudahnya' => $transaksi->refresh()->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return back()->with('success', "{$transaksi->invoice_code} sudah diterima di pos.");
    }

    public function updateNominal(Request $request, $id)
    {
        $data = $request->validate([
            'nominal_dana' => 'required|numeric|min:1000|max:10000000',
        ]);

        $transaksi = TransaksiDanJadwal::findOrFail($id);

        $before = $transaksi->toArray();
        $transaksi->nominal_dana = (int) $data['nominal_dana'];
        $transaksi->save();

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'update_nominal_kalender',
            'target_tabel' => 'transaksi_dan_jadwal',
            'target_id' => $transaksi->id,
            'data_sebelumnya' => $before,
            'data_sesudahnya' => $transaksi->refresh()->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return redirect()->route('logistik.kalender')
            ->with('success', "Nominal {$transaksi->invoice_code} Rp " . number_format($transaksi->nominal_dana, 0, ',', '.'));
    }
}
