<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        // 1. Validasi input dari frontend
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        // 2. Cari user berdasarkan email di database
        $user = User::where('email', $request->email)->first();

        // 3. Cek apakah user ada dan password-nya cocok
        if (! $user || ! Hash::check($request->password, $user->password)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Email atau password salah, silakan cek kembali.'
            ], 401);
        }

        // 4. Bikin Token Akses untuk React (Membawa data Role)
        $token = $user->createToken('auth_token')->plainTextToken;

        // 5. Kirim respon sukses balik ke React beserta data penting si user
        return response()->json([
            'status' => 'success',
            'message' => 'Selamat datang kembali, ' . $user->name,
            'access_token' => $token,
            'token_type' => 'Bearer',
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role, // Ini penentu halaman dashboard di React nanti
                'rt_asal' => $user->rt_asal,
                'alamat' => $user->alamat_blok_no
            ]
        ], 200);
    }

    public function logout(Request $request)
    {
        // Hapus token akses yang sedang aktif saat ini
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Berhasil logout dari sistem.'
        ]);
    }
}