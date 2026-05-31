<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AuditLog extends Model
{
    protected $table = 'audit_logs';

    protected $fillable = [
        'user_id',
        'aksi',
        'target_tabel',
        'target_id',
        'data_sebelumnya',
        'data_sesudahnya',
        'ip_address',
        'user_agent',
    ];

    protected function casts(): array
    {
        return [
            'data_sebelumnya' => 'array',
            'data_sesudahnya' => 'array',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
