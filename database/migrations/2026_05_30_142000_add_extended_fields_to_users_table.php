<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('no_hp_whatsapp', 20)->nullable()->after('email');
            $table->string('alamat_blok_no')->nullable()->after('no_hp_whatsapp');
            $table->string('rt_asal', 20)->nullable()->after('alamat_blok_no');
            $table->enum('role', ['admin_utama', 'admin_keuangan', 'warga', 'security', 'cook'])->default('warga')->after('rt_asal');
            $table->string('latitude', 20)->nullable()->after('role');
            $table->string('longitude', 20)->nullable()->after('latitude');
            $table->string('foto_depan_lokasi')->nullable()->after('longitude');
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropSoftDeletes();
            $table->dropColumn([
                'no_hp_whatsapp',
                'alamat_blok_no',
                'rt_asal',
                'role',
                'latitude',
                'longitude',
                'foto_depan_lokasi',
            ]);
        });
    }
};
