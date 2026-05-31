<?php

namespace App\Helpers;

use App\Models\DataSecurity;
use App\Models\PengaturanSistem;

class RamadhanHelper
{
    public static function countActiveSecurity(): int
    {
        return DataSecurity::where('is_active', true)->count();
    }

    public static function getNominalPerPorsi(): int
    {
        return (int) PengaturanSistem::getValue('nominal_per_porsi', '20000');
    }

    public static function calculateAnggaranPerSlot(): int
    {
        return static::countActiveSecurity() * static::getNominalPerPorsi();
    }

    public static function getActiveSecurityList(): array
    {
        return DataSecurity::where('is_active', true)
            ->get(['id', 'nama_security', 'catatan_kesehatan_alergi'])
            ->toArray();
    }
}
