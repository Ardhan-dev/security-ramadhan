<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateDataSecurityRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nama_security' => 'required|string|max:255',
            'no_hp' => 'nullable|string|max:20',
            'is_active' => 'boolean',
            'catatan_kesehatan_alergi' => 'nullable|string',
        ];
    }
}
