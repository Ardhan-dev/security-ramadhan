<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LogNotifikasiWa extends Model
{
    protected $table = 'log_notifikasi_wa';

    protected $fillable = [
        'user_id',
        'jenis_notifikasi',
        'pesan',
        'status_terkirim',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
