<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePengumumanRequest;
use App\Http\Requests\UpdatePengumumanRequest;
use App\Http\Resources\PengumumanResource;
use App\Models\AuditLog;
use App\Models\Pengumuman;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class PengumumanController extends Controller
{
    public function index(Request $request)
    {
        $query = Pengumuman::with('user');

        if ($request->filled('is_active')) {
            $query->where('is_active', $request->boolean('is_active'));
        }

        if ($request->filled('search')) {
            $query->where('judul', 'like', "%{$request->search}%");
        }

        $data = $query->latest()->paginate(20);

        return inertia('Pengumuman/Index', ['pengumuman' => $data]);
    }

    public function show(Pengumuman $pengumuman)
    {
        return new PengumumanResource($pengumuman->load('user'));
    }

    public function create()
    {
        return inertia('Pengumuman/Create');
    }

    public function store(StorePengumumanRequest $request)
    {
        $data = $request->validated();
        $data['user_id'] = $request->user()->id;

        $pengumuman = Pengumuman::create($data);

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'tambah_pengumuman',
            'target_tabel' => 'pengumuman',
            'target_id' => $pengumuman->id,
            'data_sesudahnya' => $pengumuman->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return redirect()->route('admin.pengumuman.index')->with('success', 'Pengumuman berhasil ditambahkan.');
    }

    public function edit(Pengumuman $pengumuman)
    {
        $pengumuman->load('user');
        return inertia('Pengumuman/Edit', ['pengumuman' => $pengumuman]);
    }

    public function update(UpdatePengumumanRequest $request, Pengumuman $pengumuman)
    {
        $before = $pengumuman->toArray();
        $pengumuman->update($request->validated());

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'ubah_pengumuman',
            'target_tabel' => 'pengumuman',
            'target_id' => $pengumuman->id,
            'data_sebelumnya' => $before,
            'data_sesudahnya' => $pengumuman->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return redirect()->route('admin.pengumuman.index')->with('success', 'Pengumuman berhasil diperbarui.');
    }

    public function destroy(Request $request, Pengumuman $pengumuman)
    {
        $before = $pengumuman->toArray();
        $id = $pengumuman->id;
        $pengumuman->delete();

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'hapus_pengumuman',
            'target_tabel' => 'pengumuman',
            'target_id' => $id,
            'data_sebelumnya' => $before,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return back()->with('success', 'Pengumuman berhasil dihapus.');
    }

    public function toggle(Request $request, Pengumuman $pengumuman)
    {
        $pengumuman->update(['is_active' => !$pengumuman->is_active]);

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => $pengumuman->is_active ? 'aktifkan_pengumuman' : 'nonaktifkan_pengumuman',
            'target_tabel' => 'pengumuman',
            'target_id' => $pengumuman->id,
            'data_sesudahnya' => $pengumuman->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return back()->with('success', 'Status pengumuman diubah.');
    }
}
