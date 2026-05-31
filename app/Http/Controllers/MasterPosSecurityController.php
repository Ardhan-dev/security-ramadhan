<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreMasterPosSecurityRequest;
use App\Http\Requests\UpdateMasterPosSecurityRequest;
use App\Http\Resources\MasterPosSecurityResource;
use App\Models\AuditLog;
use App\Models\MasterPosSecurity;
use App\Models\PengaturanSistem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class MasterPosSecurityController extends Controller
{
    public function index(Request $request)
    {
        $query = MasterPosSecurity::query();

        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('nama_pos', 'like', "%{$request->search}%")
                  ->orWhere('keterangan_lokasi', 'like', "%{$request->search}%");
            });
        }

        $data = $query->latest()->paginate(20);

        return inertia('MasterPosSecurity/Index', [
            'masterPos' => $data,
            'mapEnabled' => PengaturanSistem::getValue('map_enabled', '0') === '1',
        ]);
    }

    public function show(MasterPosSecurity $masterPosSecurity)
    {
        return new MasterPosSecurityResource($masterPosSecurity);
    }

    public function create()
    {
        return inertia('MasterPosSecurity/Create');
    }

    public function store(StoreMasterPosSecurityRequest $request)
    {
        $pos = MasterPosSecurity::create($request->validated());

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'tambah_pos_security',
            'target_tabel' => 'master_pos_security',
            'target_id' => $pos->id,
            'data_sesudahnya' => $pos->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return redirect()->route('admin.master-pos.index')->with('success', 'Pos security berhasil ditambahkan.');
    }

    public function edit(MasterPosSecurity $masterPosSecurity)
    {
        return inertia('MasterPosSecurity/Edit', ['masterPosSecurity' => $masterPosSecurity]);
    }

    public function update(UpdateMasterPosSecurityRequest $request, MasterPosSecurity $masterPosSecurity)
    {
        $before = $masterPosSecurity->toArray();
        $masterPosSecurity->update($request->validated());

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'ubah_pos_security',
            'target_tabel' => 'master_pos_security',
            'target_id' => $masterPosSecurity->id,
            'data_sebelumnya' => $before,
            'data_sesudahnya' => $masterPosSecurity->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return redirect()->route('admin.master-pos.index')->with('success', 'Pos security berhasil diperbarui.');
    }

    public function destroy(Request $request, MasterPosSecurity $masterPosSecurity)
    {
        $before = $masterPosSecurity->toArray();
        $id = $masterPosSecurity->id;
        $masterPosSecurity->delete();

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'hapus_pos_security',
            'target_tabel' => 'master_pos_security',
            'target_id' => $id,
            'data_sebelumnya' => $before,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return back()->with('success', 'Pos security berhasil dihapus.');
    }
}
