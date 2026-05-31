<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SumbanganSukarela extends Model
{
    use HasFactory;

    protected $table = 'sumbangan_sukarela';

    protected $fillable = [
        'invoice_code',
        'user_id',
        'jenis_sumbangan',
        'detail_barang_nominal',
        'bukti_transfer_atau_foto',
        'is_verified',
    ];

    protected function casts(): array
    {
        return [
            'is_verified' => 'boolean',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
