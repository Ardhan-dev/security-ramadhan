<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('data_security', function (Blueprint $table) {
            $table->id();
            $table->string('nama_security');
            $table->string('no_hp', 20)->nullable();
            $table->boolean('is_active')->default(true);
            $table->text('catatan_kesehatan_alergi')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('data_security');
    }
};
