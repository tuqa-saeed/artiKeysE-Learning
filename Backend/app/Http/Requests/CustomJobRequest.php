<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CustomJobRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
{
    return [
        'title'     => 'required|string|max:255',
        'is_active' => 'required|boolean',
    ];
}

    public function messages(): array
    {
        return [
            'title.required' => 'Title is required.',
            'title.max'      => 'Title must not exceed 255 characters.',
            'is_active.required' => 'Status is required.',
            'is_active.boolean'  => 'Status must be true or false.',
        ];
    }
}