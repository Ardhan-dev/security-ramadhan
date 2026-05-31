<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sumbangan_sukarela', function (Blueprint $table) {
            $table->id();
            $table->string('invoice_code', 30)->unique();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->string('jenis_sumbangan');
            $table->text('detail_barang_nominal');
            $table->string('bukti_transfer_atau_foto')->nullable();
            $table->boolean('is_verified')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sumbangan_sukarela');
    }
};
