<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreDataSecurityRequest;
use App\Http\Requests\UpdateDataSecurityRequest;
use App\Http\Resources\DataSecurityResource;
use App\Models\AuditLog;
use App\Models\DataSecurity;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class DataSecurityController extends Controller
{
    public function index(Request $request)
    {
        $query = DataSecurity::query();

        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('nama_security', 'like', "%{$request->search}%")
                  ->orWhere('no_hp', 'like', "%{$request->search}%");
            });
        }

        if ($request->filled('is_active')) {
            $query->where('is_active', $request->boolean('is_active'));
        }

        $data = $query->latest()->paginate(20);

        return inertia('DataSecurity/Index', ['dataSecurity' => $data]);
    }

    public function show(DataSecurity $dataSecurity)
    {
        return new DataSecurityResource($dataSecurity);
    }

    public function create()
    {
        return inertia('DataSecurity/Create');
    }

    public function store(StoreDataSecurityRequest $request)
    {
        $security = DataSecurity::create($request->validated());

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'tambah_data_security',
            'target_tabel' => 'data_security',
            'target_id' => $security->id,
            'data_sesudahnya' => $security->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return redirect()->route('admin.data-security.index')->with('success', 'Data security berhasil ditambahkan.');
    }

    public function edit(DataSecurity $dataSecurity)
    {
        return inertia('DataSecurity/Edit', ['dataSecurity' => $dataSecurity]);
    }

    public function update(UpdateDataSecurityRequest $request, DataSecurity $dataSecurity)
    {
        $before = $dataSecurity->toArray();
        $dataSecurity->update($request->validated());

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'ubah_data_security',
            'target_tabel' => 'data_security',
            'target_id' => $dataSecurity->id,
            'data_sebelumnya' => $before,
            'data_sesudahnya' => $dataSecurity->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return redirect()->route('admin.data-security.index')->with('success', 'Data security berhasil diperbarui.');
    }

    public function destroy(Request $request, DataSecurity $dataSecurity)
    {
        $before = $dataSecurity->toArray();
        $id = $dataSecurity->id;
        $dataSecurity->delete();

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'hapus_data_security',
            'target_tabel' => 'data_security',
            'target_id' => $id,
            'data_sebelumnya' => $before,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return back()->with('success', 'Data security berhasil dihapus.');
    }
}
