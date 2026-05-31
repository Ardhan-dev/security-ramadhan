<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DataSecurityResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'nama_security' => $this->nama_security,
            'no_hp' => $this->no_hp,
            'is_active' => $this->is_active,
            'catatan_kesehatan_alergi' => $this->catatan_kesehatan_alergi,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
