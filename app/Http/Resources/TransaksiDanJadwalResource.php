<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TransaksiDanJadwalResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'invoice_code' => $this->invoice_code,
            'user' => new UserResource($this->whenLoaded('user')),
            'konfirmator' => new UserResource($this->whenLoaded('konfirmator')),
            'lokasi_pos' => new MasterPosSecurityResource($this->whenLoaded('lokasiPos')),
            'petugas_security' => new DataSecurityResource($this->whenLoaded('petugasSecurity')),
            'tanggal_masehi' => $this->tanggal_masehi,
            'hari_ramadhan' => $this->hari_ramadhan,
            'waktu_makan' => $this->waktu_makan,
            'nominal_dana' => $this->nominal_dana,
            'metode_bayar' => $this->metode_bayar,
            'status_booking' => $this->status_booking,
            'bukti_transfer' => $this->bukti_transfer,
            'alasan_komitmen' => $this->alasan_komitmen,
            'booking_expired_at' => $this->booking_expired_at,
            'titik_pengambilan' => $this->titik_pengambilan,
            'status_logistik' => $this->status_logistik,
            'waktu_diterima_di_pos' => $this->waktu_diterima_di_pos,
            'foto_serah_terima_pos' => $this->foto_serah_terima_pos,
            'tahun_periode' => $this->tahun_periode,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
