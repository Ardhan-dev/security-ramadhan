<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PengaturanSistem extends Model
{
    protected $table = 'pengaturan_sistem';

    protected $fillable = [
        'key',
        'value',
        'keterangan',
    ];

    public static function getValue(string $key, mixed $default = null): mixed
    {
        $record = static::where('key', $key)->first();
        return $record ? $record->value : $default;
    }

    public static function setValue(string $key, mixed $value, ?string $keterangan = null): void
    {
        static::updateOrCreate(
            ['key' => $key],
            ['value' => $value, 'keterangan' => $keterangan]
        );
    }
}
