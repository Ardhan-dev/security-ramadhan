<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

#[Fillable([
    'name',
    'email',
    'password',
    'no_hp_whatsapp',
    'alamat_blok_no',
    'rt_asal',
    'role',
    'latitude',
    'longitude',
    'foto_depan_lokasi',
])]
#[Hidden(['password', 'remember_token'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable, SoftDeletes;

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function transaksiDanJadwals(): HasMany
    {
        return $this->hasMany(TransaksiDanJadwal::class, 'user_id');
    }

    public function konfirmasiTransaksi(): HasMany
    {
        return $this->hasMany(TransaksiDanJadwal::class, 'dikonfirmasi_oleh');
    }

    public function sumbanganSukarelas(): HasMany
    {
        return $this->hasMany(SumbanganSukarela::class);
    }

    public function pengumumen(): HasMany
    {
        return $this->hasMany(Pengumuman::class);
    }

    public function auditLogs(): HasMany
    {
        return $this->hasMany(AuditLog::class);
    }

    public function logNotifikasiWas(): HasMany
    {
        return $this->hasMany(LogNotifikasiWa::class);
    }

    public function hasRole(string $role): bool
    {
        return $this->role === $role;
    }

    public function hasAnyRole(array $roles): bool
    {
        return in_array($this->role, $roles);
    }
}
