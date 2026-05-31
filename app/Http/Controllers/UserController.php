<?php

namespace App\Http\Controllers;

use App\Models\AuditLog;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;

class UserController extends Controller
{
    public function index(Request $request)
    {
        $query = User::query();

        if ($request->filled('role')) {
            $query->where('role', $request->role);
        }

        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('name', 'like', "%{$request->search}%")
                  ->orWhere('email', 'like', "%{$request->search}%")
                  ->orWhere('alamat_blok_no', 'like', "%{$request->search}%");
            });
        }

        $users = $query->latest()->paginate(20);

        return inertia('Users/Index', ['users' => $users]);
    }

    public function show(User $user)
    {
        return response()->json($user);
    }

    public function create()
    {
        return inertia('Users/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => ['required', Password::min(8)->mixedCase()->symbols()],
            'no_hp_whatsapp' => 'nullable|string|max:20',
            'alamat_blok_no' => 'nullable|string|max:255',
            'rt_asal' => 'nullable|string|max:20',
            'role' => 'required|in:admin_utama,admin_keuangan,warga,security,cook',
        ]);

        $validated['password'] = Hash::make($validated['password']);

        $user = User::create($validated);

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'tambah_user',
            'target_tabel' => 'users',
            'target_id' => $user->id,
            'data_sesudahnya' => $user->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return redirect()->route('admin.users.index')->with('success', 'User berhasil ditambahkan.');
    }

    public function edit(User $user)
    {
        return inertia('Users/Edit', ['user' => $user]);
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $user->id,
            'no_hp_whatsapp' => 'nullable|string|max:20',
            'alamat_blok_no' => 'nullable|string|max:255',
            'rt_asal' => 'nullable|string|max:20',
            'role' => 'required|in:admin_utama,admin_keuangan,warga,security,cook',
        ]);

        if ($request->filled('password')) {
            $request->validate(['password' => ['string', Password::min(8)->mixedCase()->symbols()]]);
            $validated['password'] = Hash::make($request->password);
        }

        $before = $user->toArray();
        $user->update($validated);

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'ubah_user',
            'target_tabel' => 'users',
            'target_id' => $user->id,
            'data_sebelumnya' => $before,
            'data_sesudahnya' => $user->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return redirect()->route('admin.users.index')->with('success', 'User berhasil diperbarui.');
    }

    public function destroy(Request $request, User $user)
    {
        if ($user->id === Auth::id()) {
            return back()->with('error', 'Anda tidak bisa menghapus akun sendiri.');
        }

        $before = $user->toArray();
        $id = $user->id;
        $user->delete();

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'hapus_user',
            'target_tabel' => 'users',
            'target_id' => $id,
            'data_sebelumnya' => $before,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return back()->with('success', 'User berhasil dihapus.');
    }

    public function restore(Request $request, $id)
    {
        $user = User::withTrashed()->findOrFail($id);
        $user->restore();

        AuditLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'restore_user',
            'target_tabel' => 'users',
            'target_id' => $user->id,
            'data_sesudahnya' => $user->toArray(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return back()->with('success', 'User berhasil direstore.');
    }
}
