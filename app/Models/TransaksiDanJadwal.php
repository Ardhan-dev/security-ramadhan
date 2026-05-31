<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class TransaksiDanJadwal extends Model
{
    use SoftDeletes;

    protected $table = 'transaksi_dan_jadwal';

    protected $fillable = [
        'invoice_code',
        'user_id',
        'tanggal_masehi',
        'hari_ramadhan',
        'waktu_makan',
        'nominal_dana',
        'metode_bayar',
        'status_booking',
        'bukti_transfer',
        'alasan_komitmen',
        'booking_expired_at',
        'titik_pengambilan',
        'lokasi_id',
        'status_logistik',
        'dikonfirmasi_oleh',
        'petugas_lapangan',
        'waktu_diterima_di_pos',
        'foto_serah_terima_pos',
        'tahun_periode',
    ];

    protected function casts(): array
    {
        return [
            'tanggal_masehi' => 'date',
            'nominal_dana' => 'decimal:2',
            'booking_expired_at' => 'datetime',
            'waktu_diterima_di_pos' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function konfirmator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'dikonfirmasi_oleh');
    }

    public function lokasiPos(): BelongsTo
    {
        return $this->belongsTo(MasterPosSecurity::class, 'lokasi_id');
    }

    public function petugasSecurity(): BelongsTo
    {
        return $this->belongsTo(DataSecurity::class, 'petugas_lapangan');
    }
}
