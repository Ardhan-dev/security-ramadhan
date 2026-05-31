<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DataSecurityController;
use App\Http\Controllers\ExportController;
use App\Http\Controllers\LogistikController;
use App\Http\Controllers\MasterPosSecurityController;
use App\Http\Controllers\PengaturanSistemController;
use App\Http\Controllers\PengumumanController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\SumbanganSukarelaController;
use App\Http\Controllers\TransaksiDanJadwalController;
use App\Http\Controllers\UserController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', [DashboardController::class, 'index'])->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware(['auth', 'verified', 'role:admin_utama'])->prefix('admin')->name('admin.')->group(function () {
    Route::resource('users', UserController::class);
    Route::resource('pengaturan-sistem', PengaturanSistemController::class);
    Route::resource('data-security', DataSecurityController::class);
    Route::resource('master-pos', MasterPosSecurityController::class);
    Route::resource('pengumuman', PengumumanController::class);
    Route::patch('/pengumuman/{pengumuman}/toggle', [PengumumanController::class, 'toggle'])->name('pengumuman.toggle');
});

Route::middleware(['auth', 'verified', 'role:admin_utama,admin_keuangan'])->prefix('keuangan')->name('keuangan.')->group(function () {
    Route::get('/transaksi', [TransaksiDanJadwalController::class, 'index'])->name('transaksi.index');
    Route::get('/transaksi/{transaksiDanJadwal}', [TransaksiDanJadwalController::class, 'show'])->name('transaksi.show');
    Route::get('/export/transaksi/csv', [ExportController::class, 'transaksiCsv'])->name('export.transaksi.csv');
    Route::get('/export/transaksi/pdf', [ExportController::class, 'transaksiPdf'])->name('export.transaksi.pdf');
});

Route::middleware(['auth', 'verified', 'role:security'])->prefix('security')->name('security.')->group(function () {
    Route::get('/jadwal', [LogistikController::class, 'dashboard'])->name('jadwal');
});

Route::middleware(['auth', 'verified', 'role:cook'])->prefix('cook')->name('cook.')->group(function () {
    Route::get('/produksi', [LogistikController::class, 'dashboard'])->name('produksi');
});

Route::middleware(['auth', 'verified', 'role:security,cook,admin_utama,admin_keuangan'])->name('logistik.')->group(function () {
    Route::get('/logistik/kalender', [LogistikController::class, 'kalender'])->name('kalender');
    Route::patch('/logistik/cook-siapkan/{transaksiDanJadwal}', [LogistikController::class, 'cookSiapkan'])
        ->middleware('role:cook,admin_utama')->name('cook-siapkan');
    Route::patch('/logistik/satpam-terima/{transaksiDanJadwal}', [LogistikController::class, 'satpamTerima'])
        ->middleware('role:security,admin_utama')->name('satpam-terima');
    Route::patch('/logistik/update-nominal/{transaksiDanJadwal}', [LogistikController::class, 'updateNominal'])
        ->middleware('role:admin_utama,admin_keuangan')->name('update-nominal');
});

Route::middleware(['auth', 'verified', 'role:warga,admin_utama,admin_keuangan'])->prefix('warga')->name('warga.')->group(function () {
    Route::get('/kalender', [TransaksiDanJadwalController::class, 'kalender'])->name('kalender');
    Route::post('/booking', [TransaksiDanJadwalController::class, 'booking'])->middleware('throttle:10,1')->name('booking');
});

Route::middleware(['auth', 'verified', 'role:warga,admin_utama,admin_keuangan'])->name('sumbangan.')->group(function () {
    Route::get('/sumbangan', [SumbanganSukarelaController::class, 'index'])->name('index');
    Route::get('/sumbangan/create', [SumbanganSukarelaController::class, 'create'])->name('create');
    Route::post('/sumbangan', [SumbanganSukarelaController::class, 'store'])->name('store');
    Route::get('/sumbangan/{sumbanganSukarela}/edit', [SumbanganSukarelaController::class, 'edit'])->name('edit');
    Route::put('/sumbangan/{sumbanganSukarela}', [SumbanganSukarelaController::class, 'update'])->name('update');
    Route::delete('/sumbangan/{sumbanganSukarela}', [SumbanganSukarelaController::class, 'destroy'])->name('destroy');
    Route::patch('/sumbangan/{sumbanganSukarela}/verify', [SumbanganSukarelaController::class, 'verify'])->name('verify');
});

Route::middleware(['auth', 'verified', 'role:warga,admin_utama,admin_keuangan'])->group(function () {
    Route::get('/export/sumbangan/csv', [ExportController::class, 'sumbanganCsv'])->name('export.sumbangan.csv');
    Route::get('/export/sumbangan/pdf', [ExportController::class, 'sumbanganPdf'])->name('export.sumbangan.pdf');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::patch('/transaksi/{transaksiDanJadwal}/terima', [TransaksiDanJadwalController::class, 'konfirmasiTerima'])
        ->name('transaksi.terima')
        ->middleware('role:security,cook,admin_utama');
    Route::patch('/transaksi/{transaksiDanJadwal}/logistik', [TransaksiDanJadwalController::class, 'updateLogistik'])
        ->name('transaksi.logistik')
        ->middleware('role:cook,admin_utama');
    Route::patch('/transaksi/{transaksiDanJadwal}/verifikasi', [TransaksiDanJadwalController::class, 'verifikasiPembayaran'])
        ->name('transaksi.verifikasi')
        ->middleware('role:admin_utama,admin_keuangan');
    Route::post('/transaksi/{transaksiDanJadwal}/upload-bukti', [TransaksiDanJadwalController::class, 'uploadBukti'])
        ->name('transaksi.upload-bukti');
});

require __DIR__.'/auth.php';
