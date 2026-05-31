<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SumbanganSukarelaResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'invoice_code' => $this->invoice_code,
            'user' => new UserResource($this->whenLoaded('user')),
            'jenis_sumbangan' => $this->jenis_sumbangan,
            'detail_barang_nominal' => $this->detail_barang_nominal,
            'bukti_transfer_atau_foto' => $this->bukti_transfer_atau_foto,
            'is_verified' => $this->is_verified,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
