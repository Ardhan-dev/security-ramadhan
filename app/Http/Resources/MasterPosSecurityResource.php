<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class MasterPosSecurityResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'nama_pos' => $this->nama_pos,
            'latitude' => $this->latitude,
            'longitude' => $this->longitude,
            'keterangan_lokasi' => $this->keterangan_lokasi,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
