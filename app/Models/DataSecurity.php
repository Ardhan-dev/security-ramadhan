<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class DataSecurity extends Model
{
    use HasFactory;

    protected $table = 'data_security';

    protected $fillable = [
        'nama_security',
        'no_hp',
        'is_active',
        'catatan_kesehatan_alergi',
    ];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
        ];
    }

    public function transaksiDanJadwals(): HasMany
    {
        return $this->hasMany(TransaksiDanJadwal::class, 'petugas_lapangan');
    }
}
