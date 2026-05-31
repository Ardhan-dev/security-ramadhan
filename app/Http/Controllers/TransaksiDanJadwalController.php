<?php

namespace App\Http\Controllers;

use App\Helpers\RamadhanHelper;
use App\Http\Resources\TransaksiDanJadwalResource;
use App\Models\AuditLog;
use App\Models\TransaksiDanJadwal;
use Illuminate\Http\Request;

class TransaksiDanJadwalController extends Controller
{
    public function index(Request $request)
    {
        $query = TransaksiDanJadwal::with(['user', 'konfirmator', 'lokasiPos', 'petugasSecurity']);
        $role = $request->user()->role;

        if ($role === 'warga') {
            $query->where('user_id', $request->user()->id);
        }

        if ($role === 'security') {
            $query->whereDate('tanggal_masehi', today());
            $query->whereIn('status_booking', ['lunas', 'pending', 'reserved']);
        }

        if ($role === 'cook') {
            $query->whereDate('tanggal_masehi', today());
        }

        if ($request->filled('tahun_periode')) {
            $query->where('tahun_periode', $request->tahun_periode);
        }

        if ($request->filled('status_booking')) {
            $query->where('status_booking', $request->status_booking);
        }

        if ($request->filled('tanggal_masehi')) {
            $query->whereDate('tanggal_masehi', $request->tanggal_masehi);
        }

        $transaksi = $query->latest()->paginate(20);

        $view = match ($role) {
            'security' => 'Security/Jadwal',
            'cook' => 'Cook/Produksi',
            default => 'Transaksi/Index',
        };

        return inertia($view, [
            'transaksi' => $transaksi,
            'filters' => $request->only(['status_booking', 'tanggal_masehi', 'tahun_periode']),
        ]);
    }

    public function show(Request $request, TransaksiDanJadwal $transaksiDanJadwal)
    {
        $transaksiDanJadwal->load(['user', 'konfirmator', 'lokasiPos', 'petugasSecurity']);

        if ($request->expectsJson()) {
            return new TransaksiDanJadwalResource($transaksiDanJadwal);
        }

        return inertia('Transaksi/Show', ['transaksi' => $transaksiDanJadwal]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'tanggal_masehi' => 'required|date',
            'waktu_makan' => 'required|in:sahur,buka_puasa',
            'nominal_dana' => 'required|numeric|min:0',
            'metode_bayar' => 'required|in:instant,komitmen',
            'alasan_komitmen' => 'required_if:metode_bayar,komitmen|nullable|string',
        ]);

        $validated['user_id'] = $request->user()->id;
        $validated['invoice_code'] = $this->generateInvoiceCode();

        $transaksi = TransaksiDanJadwal::create($validated);

        return back()->with('success', 'Transaksi berhasil dibuat.');
    }

    public function uploadBukti(Request $request, TransaksiDanJadwal $transaksiDanJadwal)
    {
        $request->validate([
            'bukti_transfer' => 'required|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        $path = $request->file('bukti_transfer')->store('bukti-transfer', 'public');
        $transaksiDanJadwal->update(['bukti_transfer' => $path]);

        return back()->with('success', 'Bukti transfer berhasil diupload.');
    }

    public function kalender(Request $request)
    {
        $user = $request->user();
        $tahunPeriode = $request->input('tahun_periode', '2027');

        $bookings = TransaksiDanJadwal::where('tahun_periode', $tahunPeriode)
            ->where(function ($q) use ($user) {
                $q->where('user_id', $user->id)
                  ->orWhereIn('status_booking', ['pending', 'reserved', 'lunas']);
            })
            ->get(['id', 'tanggal_masehi', 'waktu_makan', 'status_booking', 'user_id', 'invoice_code', 'nominal_dana', 'bukti_transfer']);

        $anggaranPerSlot = RamadhanHelper::calculateAnggaranPerSlot();
        $jumlahPorsi = RamadhanHelper::countActiveSecurity();
        $hargaPerPorsi = RamadhanHelper::getNominalPerPorsi();

        return inertia('Warga/Kalender', [
            'bookings' => $bookings,
            'tahunPeriode' => $tahunPeriode,
            'anggaranPerSlot' => $anggaranPerSlot,
            'jumlahPorsi' => $jumlahPorsi,
            'hargaPerPorsi' => $hargaPerPorsi,
        ]);
    }

    public function booking(Request $request)
    {
        $user = $request->user();

        $request->validate([
            'tanggal_masehi' => 'required|date',
            'sahur' => 'boolean',
            'buka_puasa' => 'boolean',
            'metode_bayar' => 'required|in:instant,komitmen',
            'alasan_komitmen' => 'required_if:metode_bayar,komitmen|nullable|string',
        ]);

        $waktuList = [];
        if ($request->boolean('sahur')) $waktuList[] = 'sahur';
        if ($request->boolean('buka_puasa')) $waktuList[] = 'buka_puasa';

        if (empty($waktuList)) {
            return back()->withErrors(['error' => 'Pilih minimal satu waktu makan.']);
        }
        $nominal = RamadhanHelper::calculateAnggaranPerSlot();
        $expiredAt = $request->metode_bayar === 'instant'
            ? now()->addMinutes(30)
            : now()->addDay();
        $statusBooking = $request->metode_bayar === 'instant' ? 'pending' : 'reserved';

        $created = [];

        foreach ($waktuList as $waktu) {
            $slotTerisi = TransaksiDanJadwal::where('tanggal_masehi', $request->tanggal_masehi)
                ->where('waktu_makan', $waktu)
                ->whereIn('status_booking', ['pending', 'reserved', 'lunas'])
                ->exists();

            if ($slotTerisi) {
                return back()->withErrors(['error' => "Slot {$waktu} tanggal ini sudah dipesan warga lain."]);
            }

            $transaksi = TransaksiDanJadwal::create([
                'invoice_code' => $this->generateInvoiceCode(),
                'user_id' => $user->id,
                'tanggal_masehi' => $request->tanggal_masehi,
                'waktu_makan' => $waktu,
                'nominal_dana' => $nominal,
                'metode_bayar' => $request->metode_bayar,
                'status_booking' => $statusBooking,
                'alasan_komitmen' => $request->alasan_komitmen,
                'booking_expired_at' => $expiredAt,
                'tahun_periode' => '2027',
            ]);

            $created[] = $transaksi;
        }

        $codes = collect($created)->pluck('invoice_code')->implode(', ');

        return redirect()->route('warga.kalender')
            ->with('success', "Slot berhasil dipesan! Kode: {$codes}");
    }

    public function konfirmasiTerima(Request $request, TransaksiDanJadwal $transaksiDanJadwal)
    {
        $request->validate([
            'titik_pengambilan' => 'nullable|in:di_pos_satpam,di_rumah_cook,di_rumah_warga',
        ]);

        $transaksiDanJadwal->update([
            'status_logistik' => 'diterima_di_pos',
            'dikonfirmasi_oleh' => $request->user()->id,
            'waktu_diterima_di_pos' => now(),
            'titik_pengambilan' => $request->titik_pengambilan ?? $transaksiDanJadwal->titik_pengambilan,
        ]);

        AuditLog::create([
            'user_id' => $request->user()->id,
            'aksi' => 'konfirmasi_terima',
            'target_tabel' => 'transaksi_dan_jadwal',
            'target_id' => $transaksiDanJadwal->id,
            'data_sesudahnya' => $transaksiDanJadwal->fresh()->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return back()->with('success', "Penerimaan {$transaksiDanJadwal->invoice_code} berhasil dikonfirmasi.");
    }

    public function updateLogistik(Request $request, TransaksiDanJadwal $transaksiDanJadwal)
    {
        $request->validate([
            'status_logistik' => 'required|in:proses_dapur,siap_antar,dalam_perjalanan,diterima_di_pos',
        ]);

        $before = $transaksiDanJadwal->toArray();
        $transaksiDanJadwal->update(['status_logistik' => $request->status_logistik]);

        AuditLog::create([
            'user_id' => $request->user()->id,
            'aksi' => 'update_logistik',
            'target_tabel' => 'transaksi_dan_jadwal',
            'target_id' => $transaksiDanJadwal->id,
            'data_sebelumnya' => $before,
            'data_sesudahnya' => $transaksiDanJadwal->fresh()->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return back()->with('success', "Status logistik {$transaksiDanJadwal->invoice_code} diubah.");
    }

    public function verifikasiPembayaran(Request $request, TransaksiDanJadwal $transaksiDanJadwal)
    {
        $before = $transaksiDanJadwal->toArray();
        $transaksiDanJadwal->update([
            'status_booking' => 'lunas',
            'dikonfirmasi_oleh' => $request->user()->id,
        ]);

        AuditLog::create([
            'user_id' => $request->user()->id,
            'aksi' => 'verifikasi_pembayaran',
            'target_tabel' => 'transaksi_dan_jadwal',
            'target_id' => $transaksiDanJadwal->id,
            'data_sebelumnya' => $before,
            'data_sesudahnya' => $transaksiDanJadwal->fresh()->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return back()->with('success', "Pembayaran {$transaksiDanJadwal->invoice_code} diverifikasi.");
    }

    private function generateInvoiceCode(): string
    {
        $date = now()->format('md');
        $random = strtoupper(substr(str_shuffle('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'), 0, 4));
        $code = "SR27-{$date}-{$random}";

        while (TransaksiDanJadwal::where('invoice_code', $code)->exists()) {
            $random = strtoupper(substr(str_shuffle('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'), 0, 4));
            $code = "SR27-{$date}-{$random}";
        }

        return $code;
    }
}
