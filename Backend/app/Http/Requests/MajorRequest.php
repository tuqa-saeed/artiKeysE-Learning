<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class MajorRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     */
    public function rules(): array
    {
        $majorId = $this->route('major');

        return [
            'name' => 'required|string|max:255|unique:majors,name,' . $majorId,
            'is_active' => 'nullable|boolean',
        ];
    }
}