<?php

namespace App\Http\Controllers;

use App\Models\AuditLog;
use App\Models\PengaturanSistem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class PengaturanSistemController extends Controller
{
    public function index()
    {
        $settings = PengaturanSistem::all();
        return inertia('PengaturanSistem/Index', ['settings' => $settings]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'key' => 'required|string|unique:pengaturan_sistem,key',
            'value' => 'required|string',
            'keterangan' => 'nullable|string',
        ]);

        $setting = PengaturanSistem::create($validated);

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'tambah_pengaturan',
            'target_tabel' => 'pengaturan_sistem',
            'target_id' => $setting->id,
            'data_sesudahnya' => $setting->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return back()->with('success', 'Pengaturan berhasil ditambahkan.');
    }

    public function update(Request $request, PengaturanSistem $pengaturanSistem)
    {
        $validated = $request->validate([
            'value' => 'required|string',
            'keterangan' => 'nullable|string',
        ]);

        $before = $pengaturanSistem->toArray();
        $pengaturanSistem->update($validated);

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'ubah_pengaturan',
            'target_tabel' => 'pengaturan_sistem',
            'target_id' => $pengaturanSistem->id,
            'data_sebelumnya' => $before,
            'data_sesudahnya' => $pengaturanSistem->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return back()->with('success', 'Pengaturan berhasil diperbarui.');
    }

    public function destroy(Request $request, PengaturanSistem $pengaturanSistem)
    {
        $before = $pengaturanSistem->toArray();
        $id = $pengaturanSistem->id;
        $pengaturanSistem->delete();

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'hapus_pengaturan',
            'target_tabel' => 'pengaturan_sistem',
            'target_id' => $id,
            'data_sebelumnya' => $before,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return back()->with('success', 'Pengaturan berhasil dihapus.');
    }
}
