<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreSumbanganSukarelaRequest;
use App\Http\Requests\UpdateSumbanganSukarelaRequest;
use App\Http\Resources\SumbanganSukarelaResource;
use App\Models\AuditLog;
use App\Models\SumbanganSukarela;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class SumbanganSukarelaController extends Controller
{
    public function index(Request $request)
    {
        $query = SumbanganSukarela::with('user');

        if ($request->user()->role === 'warga') {
            $query->where('user_id', $request->user()->id);
        }

        if ($request->filled('is_verified')) {
            $query->where('is_verified', $request->boolean('is_verified'));
        }

        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('invoice_code', 'like', "%{$request->search}%")
                  ->orWhere('jenis_sumbangan', 'like', "%{$request->search}%");
            });
        }

        $data = $query->latest()->paginate(20);

        return inertia('SumbanganSukarela/Index', ['sumbangan' => $data]);
    }

    public function show(SumbanganSukarela $sumbanganSukarela)
    {
        return new SumbanganSukarelaResource($sumbanganSukarela->load('user'));
    }

    public function create()
    {
        return inertia('SumbanganSukarela/Create');
    }

    public function store(StoreSumbanganSukarelaRequest $request)
    {
        $data = $request->validated();
        $data['user_id'] = $request->user()->id;
        $data['invoice_code'] = $this->generateInvoiceCode();

        if ($request->hasFile('bukti_transfer_atau_foto')) {
            $data['bukti_transfer_atau_foto'] = $request->file('bukti_transfer_atau_foto')
                ->store('bukti-sumbangan', 'public');
        }

        $sumbangan = SumbanganSukarela::create($data);

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'tambah_sumbangan',
            'target_tabel' => 'sumbangan_sukarela',
            'target_id' => $sumbangan->id,
            'data_sesudahnya' => $sumbangan->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return redirect()->route('sumbangan.index')->with('success', 'Sumbangan berhasil dicatat.');
    }

    public function edit(Request $request, SumbanganSukarela $sumbanganSukarela)
    {
        if ($request->user()->role === 'warga' && $sumbanganSukarela->user_id !== $request->user()->id) {
            abort(403, 'Anda tidak memiliki akses ke sumbangan ini.');
        }
        $sumbanganSukarela->load('user');
        return inertia('SumbanganSukarela/Edit', ['sumbanganSukarela' => $sumbanganSukarela]);
    }

    public function update(UpdateSumbanganSukarelaRequest $request, SumbanganSukarela $sumbanganSukarela)
    {
        if ($request->user()->role === 'warga' && $sumbanganSukarela->user_id !== $request->user()->id) {
            abort(403, 'Anda tidak memiliki akses ke sumbangan ini.');
        }
        $data = $request->validated();

        if ($request->hasFile('bukti_transfer_atau_foto')) {
            $data['bukti_transfer_atau_foto'] = $request->file('bukti_transfer_atau_foto')
                ->store('bukti-sumbangan', 'public');
        }

        $before = $sumbanganSukarela->toArray();
        $sumbanganSukarela->update($data);

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'ubah_sumbangan',
            'target_tabel' => 'sumbangan_sukarela',
            'target_id' => $sumbanganSukarela->id,
            'data_sebelumnya' => $before,
            'data_sesudahnya' => $sumbanganSukarela->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return redirect()->route('sumbangan.index')->with('success', 'Sumbangan berhasil diperbarui.');
    }

    public function destroy(Request $request, SumbanganSukarela $sumbanganSukarela)
    {
        if ($request->user()->role === 'warga' && $sumbanganSukarela->user_id !== $request->user()->id) {
            abort(403, 'Anda tidak memiliki akses ke sumbangan ini.');
        }
        $before = $sumbanganSukarela->toArray();
        $id = $sumbanganSukarela->id;
        $sumbanganSukarela->delete();

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'hapus_sumbangan',
            'target_tabel' => 'sumbangan_sukarela',
            'target_id' => $id,
            'data_sebelumnya' => $before,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return back()->with('success', 'Sumbangan berhasil dihapus.');
    }

    public function verify(Request $request, SumbanganSukarela $sumbanganSukarela)
    {
        $sumbanganSukarela->update(['is_verified' => !$sumbanganSukarela->is_verified]);

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => $sumbanganSukarela->is_verified ? 'verifikasi_sumbangan' : 'unverifikasi_sumbangan',
            'target_tabel' => 'sumbangan_sukarela',
            'target_id' => $sumbanganSukarela->id,
            'data_sesudahnya' => $sumbanganSukarela->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return back()->with('success', 'Status verifikasi sumbangan diubah.');
    }

    private function generateInvoiceCode(): string
    {
        $date = now()->format('md');
        $random = strtoupper(substr(str_shuffle('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'), 0, 4));
        $code = "SS27-{$date}-{$random}";

        while (SumbanganSukarela::where('invoice_code', $code)->exists()) {
            $random = strtoupper(substr(str_shuffle('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'), 0, 4));
            $code = "SS27-{$date}-{$random}";
        }

        return $code;
    }
}
