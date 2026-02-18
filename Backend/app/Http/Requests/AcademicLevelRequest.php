<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class AcademicLevelRequest extends FormRequest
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
        $academicLevelId = $this->route('academic_level');

        return [
            'name' => 'required|string|max:255|unique:academic_levels,name,' . $academicLevelId,
            'description' => 'nullable|string',
        ];
    }
}