<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('transaksi_dan_jadwal', function (Blueprint $table) {
            $table->id();
            $table->string('invoice_code', 30)->unique();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->date('tanggal_masehi');
            $table->unsignedTinyInteger('hari_ramadhan')->nullable();
            $table->enum('waktu_makan', ['sahur', 'buka_puasa']);
            $table->decimal('nominal_dana', 15, 2)->default(0);
            $table->enum('metode_bayar', ['instant', 'komitmen'])->default('instant');
            $table->enum('status_booking', ['pending', 'reserved', 'lunas', 'expired', 'dibatalkan'])->default('pending');
            $table->string('bukti_transfer')->nullable();
            $table->text('alasan_komitmen')->nullable();
            $table->dateTime('booking_expired_at')->nullable();
            $table->enum('titik_pengambilan', ['di_pos_satpam', 'di_rumah_cook', 'di_rumah_warga'])->nullable();
            $table->foreignId('lokasi_id')->nullable()->constrained('master_pos_security')->nullOnDelete();
            $table->enum('status_logistik', ['proses_dapur', 'siap_antar', 'dalam_perjalanan', 'diterima_di_pos'])->nullable();
            $table->foreignId('dikonfirmasi_oleh')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('petugas_lapangan')->nullable()->constrained('data_security')->nullOnDelete();
            $table->dateTime('waktu_diterima_di_pos')->nullable();
            $table->string('foto_serah_terima_pos')->nullable();
            $table->string('tahun_periode', 4)->default('2027');
            $table->timestamps();
            $table->softDeletes();

            $table->index('tanggal_masehi');
            $table->index('status_booking');
            $table->index('tahun_periode');
            $table->index(['user_id', 'status_booking']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('transaksi_dan_jadwal');
    }
};
