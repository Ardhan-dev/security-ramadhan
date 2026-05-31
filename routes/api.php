<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DataSecurityController;
use App\Http\Controllers\MasterPosSecurityController;
use App\Http\Controllers\PengumumanController;
use App\Http\Controllers\SumbanganSukarelaController;
use App\Http\Controllers\TransaksiDanJadwalController;
use App\Http\Controllers\UserController;
use App\Http\Resources\UserResource;

// Jalur Login Terbuka (Public)
Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:5,1');

// Jalur yang butuh login terlebih dahulu (Protected via Sanctum)
Route::middleware(['auth:sanctum', 'throttle:120,1'])->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/user-profile', function (Request $request) {
        return new UserResource($request->user());
    });

    // Transaksi
    Route::get('/transaksi', [TransaksiDanJadwalController::class, 'index']);
    Route::post('/transaksi', [TransaksiDanJadwalController::class, 'store']);
    Route::get('/transaksi/{transaksiDanJadwal}', [TransaksiDanJadwalController::class, 'show']);
    Route::post('/transaksi/{transaksiDanJadwal}/upload-bukti', [TransaksiDanJadwalController::class, 'uploadBukti']);

    // Users
    Route::get('/users', [UserController::class, 'index']);
    Route::post('/users', [UserController::class, 'store']);
    Route::get('/users/{user}', [UserController::class, 'show']);
    Route::put('/users/{user}', [UserController::class, 'update']);
    Route::delete('/users/{user}', [UserController::class, 'destroy']);

    // Data Security
    Route::get('/data-security', [DataSecurityController::class, 'index']);
    Route::post('/data-security', [DataSecurityController::class, 'store']);
    Route::get('/data-security/{dataSecurity}', [DataSecurityController::class, 'show']);
    Route::put('/data-security/{dataSecurity}', [DataSecurityController::class, 'update']);
    Route::delete('/data-security/{dataSecurity}', [DataSecurityController::class, 'destroy']);

    // Master Pos Security
    Route::get('/master-pos', [MasterPosSecurityController::class, 'index']);
    Route::post('/master-pos', [MasterPosSecurityController::class, 'store']);
    Route::get('/master-pos/{masterPosSecurity}', [MasterPosSecurityController::class, 'show']);
    Route::put('/master-pos/{masterPosSecurity}', [MasterPosSecurityController::class, 'update']);
    Route::delete('/master-pos/{masterPosSecurity}', [MasterPosSecurityController::class, 'destroy']);

    // Sumbangan Sukarela
    Route::get('/sumbangan', [SumbanganSukarelaController::class, 'index']);
    Route::post('/sumbangan', [SumbanganSukarelaController::class, 'store']);
    Route::get('/sumbangan/{sumbanganSukarela}', [SumbanganSukarelaController::class, 'show']);
    Route::put('/sumbangan/{sumbanganSukarela}', [SumbanganSukarelaController::class, 'update']);
    Route::delete('/sumbangan/{sumbanganSukarela}', [SumbanganSukarelaController::class, 'destroy']);
    Route::patch('/sumbangan/{sumbanganSukarela}/verify', [SumbanganSukarelaController::class, 'verify']);

    // Pengumuman
    Route::get('/pengumuman', [PengumumanController::class, 'index']);
    Route::post('/pengumuman', [PengumumanController::class, 'store']);
    Route::get('/pengumuman/{pengumuman}', [PengumumanController::class, 'show']);
    Route::put('/pengumuman/{pengumuman}', [PengumumanController::class, 'update']);
    Route::delete('/pengumuman/{pengumuman}', [PengumumanController::class, 'destroy']);
    Route::patch('/pengumuman/{pengumuman}/toggle', [PengumumanController::class, 'toggle']);
});
