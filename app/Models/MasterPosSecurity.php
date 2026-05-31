<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class MasterPosSecurity extends Model
{
    use HasFactory;

    protected $table = 'master_pos_security';

    protected $fillable = [
        'nama_pos',
        'latitude',
        'longitude',
        'keterangan_lokasi',
    ];

    public function transaksiDanJadwals(): HasMany
    {
        return $this->hasMany(TransaksiDanJadwal::class, 'lokasi_id');
    }
}
