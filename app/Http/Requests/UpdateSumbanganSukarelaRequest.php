<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateSumbanganSukarelaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'jenis_sumbangan' => 'required|string|max:255',
            'detail_barang_nominal' => 'required|string',
            'bukti_transfer_atau_foto' => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
        ];
    }
}
